import * as XLSX from 'xlsx'

export function exportToExcel<T extends Record<string, any>>(
  data: T[],
  filename: string = '数据导出',
  columns?: Array<{ key: string; title: string }>
) {
  try {
    let exportData: any[]
    
    if (columns && columns.length > 0) {
      exportData = data.map(record => {
        const row: Record<string, any> = {}
        columns.forEach(col => {
          row[col.title] = record[col.key] ?? ''
        })
        return row
      })
    } else {
      exportData = data
    }

    const wb = XLSX.utils.book_new()
    const ws = XLSX.utils.json_to_sheet(exportData)
    
    const colWidths = columns?.map(() => ({ wch: 15 })) || 
      Object.keys(data[0] || {}).map(() => ({ wch: 15 }))
    ws['!cols'] = colWidths
    
    XLSX.utils.book_append_sheet(wb, ws, '数据表')
    
    const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-')
    const finalFilename = `${filename}_${timestamp}.xlsx`
    
    XLSX.writeFile(wb, finalFilename)
    
    return true
  } catch (error) {
    console.error('导出Excel失败:', error)
    return false
  }
}

export function exportToCSV<T extends Record<string, any>>(
  data: T[],
  filename: string = '数据导出',
  columns?: Array<{ key: string; title: string }>
) {
  try {
    if (!data || data.length === 0) {
      console.warn('没有数据可导出')
      return false
    }

    let headers: string[]
    if (columns && columns.length > 0) {
      headers = columns.map(col => col.title)
    } else {
      headers = Object.keys(data[0])
    }

    let csvContent = headers.join(',') + '\n'

    data.forEach(record => {
      const row: string[] = []
      
      if (columns && columns.length > 0) {
        columns.forEach(col => {
          const value = record[col.key] ?? ''
          const escapedValue = String(value).replace(/"/g, '""')
          row.push(`"${escapedValue}"`)
        })
      } else {
        headers.forEach(header => {
          const value = record[header] ?? ''
          const escapedValue = String(value).replace(/"/g, '""')
          row.push(`"${escapedValue}"`)
        })
      }
      
      csvContent += row.join(',') + '\n'
    })

    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    
    const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-')
    const finalFilename = `${filename}_${timestamp}.csv`
    
    link.setAttribute('href', url)
    link.setAttribute('download', finalFilename)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    return true
  } catch (error) {
    console.error('导出CSV失败:', error)
    return false
  }
}
