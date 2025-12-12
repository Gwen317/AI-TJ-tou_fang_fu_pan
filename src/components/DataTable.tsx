import { useState, useMemo } from 'react'
import { 
  ChevronDown, 
  ChevronUp, 
  Download, 
  Filter, 
  Search,
  MoreVertical,
  ArrowUpDown,
  X
} from 'lucide-react'

export interface Column<T> {
  key: keyof T | string
  label: string
  width?: number
  sortable?: boolean
  filterable?: boolean
  render?: (value: any, row: T) => React.ReactNode
}

export interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  pageSize?: number
  onExport?: (data: T[]) => void
  onRowClick?: (row: T) => void
  searchable?: boolean
  showPagination?: boolean
}

export default function DataTable<T extends Record<string, any>>({
  data,
  columns,
  pageSize = 20,
  onExport,
  onRowClick,
  searchable = true,
  showPagination = true
}: DataTableProps<T>) {
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null)
  const [filters, setFilters] = useState<Record<string, string>>({})
  const [showFilterMenu, setShowFilterMenu] = useState<string | null>(null)

  // 搜索过滤
  const filteredData = useMemo(() => {
    let result = [...data]

    // 文本搜索
    if (searchTerm) {
      result = result.filter(row =>
        columns.some(col => {
          const value = row[col.key as string]
          return value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
        })
      )
    }

    // 列过滤
    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        result = result.filter(row => {
          const cellValue = row[key]?.toString().toLowerCase()
          return cellValue?.includes(value.toLowerCase())
        })
      }
    })

    return result
  }, [data, searchTerm, filters, columns])

  // 排序
  const sortedData = useMemo(() => {
    if (!sortConfig) return filteredData

    return [...filteredData].sort((a, b) => {
      const aValue = a[sortConfig.key]
      const bValue = b[sortConfig.key]

      if (aValue === bValue) return 0

      const comparison = aValue > bValue ? 1 : -1
      return sortConfig.direction === 'asc' ? comparison : -comparison
    })
  }, [filteredData, sortConfig])

  // 分页
  const paginatedData = useMemo(() => {
    if (!showPagination) return sortedData
    const start = (currentPage - 1) * pageSize
    return sortedData.slice(start, start + pageSize)
  }, [sortedData, currentPage, pageSize, showPagination])

  const totalPages = Math.ceil(sortedData.length / pageSize)

  const handleSort = (key: string) => {
    setSortConfig(prev => {
      if (prev?.key === key) {
        return prev.direction === 'asc' 
          ? { key, direction: 'desc' }
          : null
      }
      return { key, direction: 'asc' }
    })
  }

  const handleFilter = (key: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }))
    setShowFilterMenu(null)
  }

  const clearFilter = (key: string) => {
    setFilters(prev => {
      const newFilters = { ...prev }
      delete newFilters[key]
      return newFilters
    })
  }

  const handleExport = () => {
    if (onExport) {
      onExport(sortedData)
    } else {
      // 默认导出CSV
      const headers = columns.map(col => col.label).join(',')
      const rows = sortedData.map(row =>
        columns.map(col => {
          const value = row[col.key as string]
          return `"${value?.toString().replace(/"/g, '""') || ''}"`
        }).join(',')
      )
      const csv = [headers, ...rows].join('\n')
      const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' })
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = `数据导出_${new Date().toISOString().split('T')[0]}.csv`
      link.click()
    }
  }

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg overflow-hidden">
      {/* 工具栏 */}
      <div className="p-4 border-b border-dark-border flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1">
          {searchable && (
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-dark-textSecondary" />
              <input
                type="text"
                placeholder="搜索数据..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-dark-surface border border-dark-border rounded text-white placeholder-dark-textSecondary focus:outline-none focus:ring-2 focus:ring-dark-accent"
              />
            </div>
          )}
          
          {/* 过滤标签 */}
          {Object.entries(filters).map(([key, value]) => (
            value && (
              <div key={key} className="flex items-center gap-2 px-3 py-1 bg-dark-accent/20 border border-dark-accent rounded text-sm">
                <span className="text-dark-textSecondary">
                  {columns.find(c => c.key === key)?.label}: {value}
                </span>
                <button
                  onClick={() => clearFilter(key)}
                  className="hover:text-white transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )
          ))}
        </div>

        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 bg-dark-accent hover:bg-dark-accentHover text-white rounded transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>导出</span>
        </button>
      </div>

      {/* 表格 */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-dark-surface border-b border-dark-border">
              {columns.map((column) => (
                <th
                  key={column.key as string}
                  className="px-4 py-3 text-left text-sm font-medium text-dark-textSecondary whitespace-nowrap"
                  style={{ width: column.width }}
                >
                  <div className="flex items-center gap-2">
                    <span>{column.label}</span>
                    {column.sortable !== false && (
                      <button
                        onClick={() => handleSort(column.key as string)}
                        className="p-1 hover:bg-dark-card rounded transition-colors"
                      >
                        <ArrowUpDown className="w-3 h-3" />
                      </button>
                    )}
                    {column.filterable !== false && (
                      <div className="relative">
                        <button
                          onClick={() => setShowFilterMenu(
                            showFilterMenu === column.key ? null : column.key as string
                          )}
                          className="p-1 hover:bg-dark-card rounded transition-colors"
                        >
                          <Filter className="w-3 h-3" />
                        </button>
                        {showFilterMenu === column.key && (
                          <div className="absolute top-full left-0 mt-1 w-48 bg-dark-surface border border-dark-border rounded-lg shadow-xl z-10 p-2">
                            <input
                              type="text"
                              placeholder={`过滤 ${column.label}...`}
                              value={filters[column.key as string] || ''}
                              onChange={(e) => handleFilter(column.key as string, e.target.value)}
                              className="w-full px-3 py-2 bg-dark-card border border-dark-border rounded text-white text-sm focus:outline-none focus:ring-2 focus:ring-dark-accent"
                              autoFocus
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12 text-center text-dark-textSecondary">
                  暂无数据
                </td>
              </tr>
            ) : (
              paginatedData.map((row, index) => (
                <tr
                  key={index}
                  onClick={() => onRowClick?.(row)}
                  className={`border-b border-dark-border hover:bg-dark-surface/50 transition-colors ${
                    onRowClick ? 'cursor-pointer' : ''
                  }`}
                >
                  {columns.map((column) => {
                    const value = row[column.key as string]
                    return (
                      <td
                        key={column.key as string}
                        className="px-4 py-3 text-sm text-white"
                      >
                        {column.render ? column.render(value, row) : value?.toString() || '-'}
                      </td>
                    )
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 分页 */}
      {showPagination && totalPages > 1 && (
        <div className="p-4 border-t border-dark-border flex items-center justify-between">
          <div className="text-sm text-dark-textSecondary">
            显示 {((currentPage - 1) * pageSize) + 1} - {Math.min(currentPage * pageSize, sortedData.length)} 条，共 {sortedData.length} 条
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 bg-dark-surface border border-dark-border rounded text-sm text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-dark-card transition-colors"
            >
              上一页
            </button>
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum
                if (totalPages <= 5) {
                  pageNum = i + 1
                } else if (currentPage <= 3) {
                  pageNum = i + 1
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i
                } else {
                  pageNum = currentPage - 2 + i
                }
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-3 py-1.5 rounded text-sm transition-colors ${
                      currentPage === pageNum
                        ? 'bg-dark-accent text-white'
                        : 'bg-dark-surface text-dark-textSecondary hover:bg-dark-card hover:text-white'
                    }`}
                  >
                    {pageNum}
                  </button>
                )
              })}
            </div>
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 bg-dark-surface border border-dark-border rounded text-sm text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-dark-card transition-colors"
            >
              下一页
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

