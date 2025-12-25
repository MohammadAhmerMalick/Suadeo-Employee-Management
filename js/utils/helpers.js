export function exportCSV(data) {
  const csv = [
    Object.keys(data[0]).join(','),
    ...data.map((row) => Object.values(row).join(',')),
  ].join('\n')

  download(csv, 'employees.csv', 'text/csv')
}

export function exportJSON(data) {
  download(JSON.stringify(data, null, 2), 'employees.json', 'application/json')
}

function download(content, fileName, type) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([content], { type }))
  a.download = fileName
  a.click()
}
