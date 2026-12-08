const OWNERS = ['Rahul Sharma', 'Priya Singh', 'Amit Verma', 'Neha Gupta', 'Suresh Kumar', 'Ravi Yadav', 'Anita Joshi', 'Vikram Rao']
const STATUSES = ['Active', 'Pending', 'Inactive']

const initials = (title) => title.replace(/[^A-Za-z ]/g, ' ').split(' ').filter(Boolean).slice(0, 3).map((w) => w[0].toUpperCase()).join('')
const isoDaysAgo = (n) => new Date(Date.UTC(2026, 10, 19) - n * 86400000).toISOString().slice(0, 10)

/** Temporary sample data until the real API is connected. */
export const makeMockRows = (title, count = 47) =>
  Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    code: `${initials(title)}-${String(i + 1).padStart(3, '0')}`,
    name: `${title} ${i + 1}`,
    owner: OWNERS[i % OWNERS.length],
    status: STATUSES[i % STATUSES.length],
    createdOn: isoDaysAgo(i * 2),
  }))
