const words = (s) => s.replace(/&/g, ' And ').split(/[^A-Za-z0-9]+/).filter(Boolean)

// "Planned S&OP" -> "planned-s-and-op"
export const toSlug = (s) => words(s).join('-').toLowerCase()

// "Appraisal(PMS)" -> "AppraisalPMS" (matches the page file names)
export const toPascal = (s) => words(s).map((w) => w[0].toUpperCase() + w.slice(1)).join('')
