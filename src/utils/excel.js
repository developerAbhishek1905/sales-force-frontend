// Excel helpers (export, sample template, import). exceljs is loaded on demand, so it
// does not add to the size of the initial page load.
//
// A "column" is: { key, header, required?, sample?, note?, value?(row), exportOnly?, importOnly? }

const loadExcelJS = async () => {
  const module = await import('exceljs')
  return module.default ?? module
}

const HEADER_FILL = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF3B4B88' } }

function styleHeader(sheet, columns) {
  sheet.getRow(1).eachCell((cell, i) => {
    cell.fill = HEADER_FILL
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' } }
    cell.alignment = { vertical: 'middle' }
    if (columns[i - 1]?.required) cell.font = { bold: true, color: { argb: 'FFFDE68A' } } // required = yellow text
  })
  sheet.views = [{ state: 'frozen', ySplit: 1 }]
}

const widthOf = (c) => Math.max(14, c.header.length + 4)

function download(buffer, fileName) {
  const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
  const url = URL.createObjectURL(blob)
  const link = Object.assign(document.createElement('a'), { href: url, download: fileName })
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

/** Download `rows` as an .xlsx file. */
export async function exportToExcel({ fileName, sheetName = 'Data', columns, rows }) {
  const ExcelJS = await loadExcelJS()
  const workbook = new ExcelJS.Workbook()
  const sheet = workbook.addWorksheet(sheetName)
  sheet.columns = columns.map((c) => ({ header: c.header, key: c.key, width: widthOf(c) }))
  rows.forEach((row) => sheet.addRow(Object.fromEntries(columns.map((c) => [c.key, (c.value ? c.value(row) : row[c.key]) ?? '']))))
  styleHeader(sheet, columns)
  download(await workbook.xlsx.writeBuffer(), `${fileName}.xlsx`)
}

/** Download an empty template: header + one example row, plus an Instructions sheet. */
export async function downloadSampleExcel({ fileName, sheetName = 'Data', columns }) {
  const ExcelJS = await loadExcelJS()
  const workbook = new ExcelJS.Workbook()

  const sheet = workbook.addWorksheet(sheetName)
  sheet.columns = columns.map((c) => ({ header: c.header, key: c.key, width: widthOf(c) }))
  sheet.addRow(Object.fromEntries(columns.map((c) => [c.key, c.sample ?? ''])))
  styleHeader(sheet, columns)

  const help = workbook.addWorksheet('Instructions')
  help.columns = [{ header: 'Column', key: 'c', width: 28 }, { header: 'Required', key: 'r', width: 11 }, { header: 'Notes', key: 'n', width: 80 }]
  columns.forEach((c) => help.addRow({ c: c.header, r: c.required ? 'Yes' : 'No', n: c.note ?? '' }))
  help.addRow({})
  help.addRow({ c: 'Keep the header row as it is. Delete the example row before adding your own data.' })
  styleHeader(help, [])

  download(await workbook.xlsx.writeBuffer(), `${fileName}-sample.xlsx`)
}

// Any cell value -> trimmed text (dates become YYYY-MM-DD, formulas use their result).
function cellText(value) {
  if (value === null || value === undefined) return ''
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  if (typeof value === 'object') {
    if ('result' in value) return cellText(value.result)
    if (Array.isArray(value.richText)) return value.richText.map((t) => t.text).join('').trim()
    if ('text' in value) return cellText(value.text)
    return ''
  }
  return String(value).trim()
}

const normalize = (header) => String(header ?? '').replace(/\*/g, '').trim().toLowerCase()

/**
 * Read the first sheet of an .xlsx file into [{ _row, <key>: text, ... }] using the column headers.
 * Throws a readable Error when the file is not a usable template.
 */
export async function readExcel(file, columns) {
  if (!/\.xlsx$/i.test(file.name)) throw new Error('Please choose an Excel (.xlsx) file.')

  const ExcelJS = await loadExcelJS()
  const workbook = new ExcelJS.Workbook()
  try {
    await workbook.xlsx.load(await file.arrayBuffer())
  } catch {
    throw new Error('This file could not be read. Make sure it is a valid .xlsx file.')
  }

  const sheet = workbook.worksheets[0]
  if (!sheet) throw new Error('The file has no sheets.')

  const byHeader = new Map(columns.map((c) => [normalize(c.header), c.key]))
  const keyAt = {} // column number -> key
  sheet.getRow(1).eachCell((cell, colNumber) => {
    const key = byHeader.get(normalize(cellText(cell.value)))
    if (key) keyAt[colNumber] = key
  })

  const missing = columns.filter((c) => c.required && !Object.values(keyAt).includes(c.key)).map((c) => c.header)
  if (missing.length) throw new Error(`Missing required column(s): ${missing.join(', ')}. Download the sample file to see the format.`)

  const rows = []
  sheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return
    const item = { _row: rowNumber }
    Object.entries(keyAt).forEach(([colNumber, key]) => { item[key] = cellText(row.getCell(Number(colNumber)).value) })
    if (Object.entries(item).some(([k, v]) => k !== '_row' && v !== '')) rows.push(item) // skip blank rows
  })
  return rows
}
