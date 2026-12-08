import { useRef, useState } from 'react'
import { FaFileArrowDown, FaFileExcel, FaFileExport, FaFileImport, FaXmark } from 'react-icons/fa6'
import { downloadSampleExcel, exportToExcel, readExcel } from '../../utils/excel'
import { cn } from '../../utils/cn'
import { Button, Modal } from '../ui'

/**
 * Import / Export / Sample Export buttons for a list page.
 * excel = { fileName, sheetName?, columns, importRows(rows), prepareRow?(row), onImported?() }
 * (columns: see utils/excel.js). `rows` are what Export writes (the table's current rows).
 * Import opens a dialog where the Excel file is chosen (click or drag & drop).
 * Export opens a dialog where the columns to export are chosen.
 */
export default function ExcelActions({ excel, rows }) {
  const [importOpen, setImportOpen] = useState(false)
  const [exportOpen, setExportOpen] = useState(false)
  const [busy, setBusy] = useState(null)   // 'sample'
  const [error, setError] = useState(null)

  const importColumns = excel.columns.filter((c) => !c.exportOnly)
  const exportColumns = excel.columns.filter((c) => !c.importOnly)

  const run = async (name, task) => {
    setBusy(name)
    try { await task() } catch (e) { setError(e.message) } finally { setBusy(null) }
  }
  const downloadSample = () => downloadSampleExcel({ fileName: excel.fileName, sheetName: excel.sheetName, columns: importColumns })

  return (
    <>
      {excel.importRows && <Button variant="secondary" icon={FaFileImport} onClick={() => setImportOpen(true)}>Import</Button>}
      <Button variant="secondary" icon={FaFileExport} disabled={rows.length === 0} onClick={() => setExportOpen(true)}>Export</Button>
      {excel.importRows && (
        <Button variant="secondary" icon={FaFileArrowDown} disabled={busy !== null} onClick={() => run('sample', downloadSample)}>
          Sample Export
        </Button>
      )}

      {exportOpen && <ExportDialog excel={excel} columns={exportColumns} rows={rows} onClose={() => setExportOpen(false)} />}
      {importOpen && <ImportDialog excel={excel} columns={importColumns} onSample={downloadSample} onClose={() => setImportOpen(false)} />}
      {error && (
        <Modal title="Excel error" onClose={() => setError(null)}>
          <p className="px-6 py-5 text-sm text-danger">{error}</p>
          <div className="flex justify-end border-t border-line px-6 py-4"><Button onClick={() => setError(null)}>Close</Button></div>
        </Modal>
      )}
    </>
  )
}

const exportPrefKey = (fileName) => `ff_export:${fileName}`
const loadExportPref = (fileName, columns) => {
  try {
    const saved = JSON.parse(localStorage.getItem(exportPrefKey(fileName)))
    const keys = Array.isArray(saved) ? saved.filter((k) => columns.some((c) => c.key === k)) : []
    if (keys.length) return keys
  } catch { /* ignore */ }
  return columns.map((c) => c.key) // default: every column
}

/** Choose which columns go into the Excel file. The choice is remembered for next time. */
function ExportDialog({ excel, columns, rows, onClose }) {
  const [selected, setSelected] = useState(() => loadExportPref(excel.fileName, columns))
  const [exporting, setExporting] = useState(false)
  const [error, setError] = useState(null)

  const toggle = (key) => setSelected((s) => (s.includes(key) ? s.filter((k) => k !== key) : [...s, key]))

  const submit = async () => {
    setExporting(true)
    setError(null)
    try {
      try { localStorage.setItem(exportPrefKey(excel.fileName), JSON.stringify(selected)) } catch { /* ignore */ }
      await exportToExcel({
        fileName: excel.fileName, sheetName: excel.sheetName, rows,
        columns: columns.filter((c) => selected.includes(c.key)), // keeps the table's column order
      })
      onClose()
    } catch (e) {
      setError(e.message)
      setExporting(false)
    }
  }

  return (
    <Modal title="Export to Excel" onClose={onClose} size="lg">
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-6 py-5 text-sm">
        <div className="flex items-center justify-between gap-4">
          <p className="text-muted">Choose the columns to include. {rows.length} row(s) will be exported, in the order shown in the table.</p>
          <div className="flex shrink-0 gap-3 text-xs font-medium text-primary-600">
            <button type="button" onClick={() => setSelected(columns.map((c) => c.key))} className="hover:underline">Select all</button>
            <button type="button" onClick={() => setSelected([])} className="hover:underline">Clear</button>
          </div>
        </div>
        <ul className="grid gap-1 sm:grid-cols-2">
          {columns.map((c) => (
            <li key={c.key}>
              <label className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-ink hover:bg-page">
                <input type="checkbox" checked={selected.includes(c.key)} onChange={() => toggle(c.key)} className="h-4 w-4 accent-primary-600" />
                {c.header}
              </label>
            </li>
          ))}
        </ul>
        {error && <p role="alert" className="rounded-lg bg-danger/10 px-3 py-2 text-danger">{error}</p>}
      </div>
      <div className="flex shrink-0 justify-end gap-2 border-t border-line px-6 py-4">
        <Button variant="secondary" onClick={onClose} disabled={exporting}>Cancel</Button>
        <Button icon={FaFileExport} onClick={submit} disabled={selected.length === 0 || exporting}>
          {exporting ? 'Exporting...' : `Export ${selected.length} column${selected.length === 1 ? '' : 's'}`}
        </Button>
      </div>
    </Modal>
  )
}

const formatSize = (bytes) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`)

function ImportDialog({ excel, columns, onSample, onClose }) {
  const fileInput = useRef(null)
  const [file, setFile] = useState(null)
  const [dragOver, setDragOver] = useState(false)
  const [importing, setImporting] = useState(false)
  const [error, setError] = useState(null)
  const [result, setResult] = useState(null) // { total, created, failed, errors }

  const choose = (picked) => {
    setError(null)
    if (!picked) return
    if (!/\.xlsx$/i.test(picked.name)) { setFile(null); setError('Please choose an Excel (.xlsx) file.'); return }
    setFile(picked)
  }

  const submit = async () => {
    setImporting(true)
    setError(null)
    try {
      const parsed = await readExcel(file, columns)
      if (!parsed.length) throw new Error('The file has no data rows.')
      const prepared = parsed.map((row) => {
        const { status, ...rest } = row
        const withStatus = status ? { ...rest, status: status.toUpperCase() } : rest // "Active" -> "ACTIVE"
        return excel.prepareRow ? excel.prepareRow(withStatus) : withStatus
      })
      const summary = await excel.importRows(prepared)
      setResult(summary)
      if (summary.created) await excel.onImported?.()
    } catch (e) {
      setError(e.message)
    } finally {
      setImporting(false)
    }
  }

  const importAnother = () => { setResult(null); setFile(null) }

  return (
    <Modal title="Import from Excel" onClose={importing ? () => {} : onClose} size="lg">
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-6 py-5 text-sm">
        {result ? (
          <ImportSummary result={result} />
        ) : (
          <>
            <p className="text-muted">
              Choose an <b>.xlsx</b> file that follows the template.{' '}
              <button type="button" onClick={onSample} className="font-medium text-primary-600 underline">Download the sample file</button> to see the format.
            </p>

            <input ref={fileInput} type="file" accept=".xlsx" hidden onChange={(e) => { choose(e.target.files?.[0]); e.target.value = '' }} />
            {file ? (
              <div className="flex items-center gap-3 rounded-lg border border-line bg-page px-4 py-3">
                <FaFileExcel size={22} className="text-success" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-ink">{file.name}</p>
                  <p className="text-xs text-muted">{formatSize(file.size)}</p>
                </div>
                <button type="button" aria-label="Remove file" disabled={importing} onClick={() => setFile(null)} className="rounded-lg p-2 text-muted hover:bg-line">
                  <FaXmark size={14} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInput.current.click()}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => { e.preventDefault(); setDragOver(false); choose(e.dataTransfer.files?.[0]) }}
                className={cn('flex w-full flex-col items-center gap-2 rounded-lg border-2 border-dashed px-6 py-10 transition-colors',
                  dragOver ? 'border-primary-500 bg-primary-50' : 'border-line hover:border-primary-500 hover:bg-page')}
              >
                <FaFileExcel size={30} className="text-muted" />
                <span className="font-medium text-ink">Click to select an Excel file</span>
                <span className="text-xs text-muted">or drag and drop it here (.xlsx)</span>
              </button>
            )}
            {error && <p role="alert" className="rounded-lg bg-danger/10 px-3 py-2 text-danger">{error}</p>}
          </>
        )}
      </div>

      <div className="flex shrink-0 justify-end gap-2 border-t border-line px-6 py-4">
        {result ? (
          <>
            {result.failed > 0 && <Button variant="secondary" onClick={importAnother}>Import another file</Button>}
            <Button onClick={onClose}>Done</Button>
          </>
        ) : (
          <>
            <Button variant="secondary" onClick={onClose} disabled={importing}>Cancel</Button>
            <Button icon={FaFileImport} onClick={submit} disabled={!file || importing}>{importing ? 'Importing...' : 'Import'}</Button>
          </>
        )}
      </div>
    </Modal>
  )
}

function ImportSummary({ result }) {
  const { total, created, failed, errors = [] } = result
  return (
    <>
      <p className="text-base text-ink">
        <span className="font-semibold text-success">{created} imported</span>
        {failed > 0 && <>, <span className="font-semibold text-danger">{failed} failed</span></>} out of {total} row(s).
      </p>
      {failed > 0 && (
        <>
          <div className="max-h-64 overflow-y-auto rounded-lg border border-line">
            <table className="w-full text-left">
              <thead className="sticky top-0 bg-page text-muted"><tr><th className="w-24 px-3 py-2 font-medium">Excel row</th><th className="px-3 py-2 font-medium">Problem</th></tr></thead>
              <tbody>
                {errors.map((e) => (
                  <tr key={e.row} className="border-t border-line"><td className="px-3 py-2">{e.row}</td><td className="px-3 py-2 text-danger">{e.message}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-muted">Fix these rows in your file and import again. Remove the rows that already imported first, or they will show up as duplicates.</p>
        </>
      )}
    </>
  )
}
