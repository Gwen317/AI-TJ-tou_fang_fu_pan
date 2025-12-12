import { useState, useMemo, useRef } from 'react'
import { 
  ChevronDown, 
  ChevronUp, 
  Filter, 
  Download, 
  Search,
  ArrowUpDown,
  X,
  Sparkles
} from 'lucide-react'

export interface Column<T = any> {
  key: string
  title: string
  width?: number
  fixed?: 'left' | 'right'
  sortable?: boolean
  filterable?: boolean
  render?: (value: any, record: T, index: number) => React.ReactNode
  dataIndex?: string
}

export interface MultiTableProps<T = any> {
  columns: Column<T>[]
  data: T[]
  loading?: boolean
  pagination?: {
    pageSize?: number
    showSizeChanger?: boolean
  }
  onExport?: (data: T[]) => void
  onRowClick?: (record: T, index: number) => void
  onAIAnalysis?: (selectedData: T[]) => void
  selectedRowKeys?: string[]
  rowKey?: string | ((record: T) => string)
}

export default function MultiTable<T extends Record<string, any> = any>({
  columns,
  data,
  loading = false,
  pagination = { pageSize: 20, showSizeChanger: true },
  onExport,
  onRowClick,
  onAIAnalysis,
  selectedRowKeys = [],
  rowKey = 'id'
}: MultiTableProps<T>) {
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(pagination.pageSize || 20)
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null)
  const [filters, setFilters] = useState<Record<string, string>>({})
  const [searchText, setSearchText] = useState('')
  const [selectedKeys, setSelectedKeys] = useState<string[]>(selectedRowKeys)
  const [filterVisible, setFilterVisible] = useState(false)
  const tableRef = useRef<HTMLDivElement>(null)

  const getRowKey = (record: T, index: number): string => {
    if (typeof rowKey === 'function') {
      return rowKey(record)
    }
    return record[rowKey] || String(index)
  }

  const processedData = useMemo(() => {
    let result = [...data]

    if (searchText) {
      result = result.filter(record => {
        return columns.some(col => {
          const value = col.dataIndex ? record[col.dataIndex] : record[col.key]
          return String(value || '').toLowerCase().includes(searchText.toLowerCase())
        })
      })
    }

    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        result = result.filter(record => {
          const col = columns.find(c => c.key === key)
          const recordValue = col?.dataIndex ? record[col.dataIndex] : record[key]
          return String(recordValue || '').toLowerCase().includes(value.toLowerCase())
        })
      }
    })

    if (sortConfig) {
      result.sort((a, b) => {
        const col = columns.find(c => c.key === sortConfig.key)
        const aValue = col?.dataIndex ? a[col.dataIndex] : a[sortConfig.key]
        const bValue = col?.dataIndex ? b[col.dataIndex] : b[sortConfig.key]
        
        if (aValue === bValue) return 0
        const comparison = aValue > bValue ? 1 : -1
        return sortConfig.direction === 'asc' ? comparison : -comparison
      })
    }

    return result
  }, [data, searchText, filters, sortConfig, columns])

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    const end = start + pageSize
    return processedData.slice(start, end)
  }, [processedData, currentPage, pageSize])

  const totalPages = Math.ceil(processedData.length / pageSize)

  const handleSort = (key: string) => {
    if (sortConfig?.key === key) {
      if (sortConfig.direction === 'asc') {
        setSortConfig({ key, direction: 'desc' })
      } else {
        setSortConfig(null)
      }
    } else {
      setSortConfig({ key, direction: 'asc' })
    }
    setCurrentPage(1)
  }

  const handleFilter = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }))
    setCurrentPage(1)
  }

  const clearFilter = (key?: string) => {
    if (key) {
      setFilters(prev => {
        const newFilters = { ...prev }
        delete newFilters[key]
        return newFilters
      })
    } else {
      setFilters({})
      setSearchText('')
    }
    setCurrentPage(1)
  }

  const handleSelectRow = (key: string) => {
    setSelectedKeys(prev => {
      if (prev.includes(key)) {
        return prev.filter(k => k !== key)
      }
      return [...prev, key]
    })
  }

  const handleSelectAll = () => {
    if (selectedKeys.length === paginatedData.length) {
      setSelectedKeys([])
    } else {
      const keys = paginatedData.map((record, index) => getRowKey(record, index))
      setSelectedKeys(keys)
    }
  }

  const handleExport = () => {
    if (onExport) {
      onExport(processedData)
    }
  }

  const handleAIAnalysis = () => {
    if (onAIAnalysis && selectedKeys.length > 0) {
      const selectedData = data.filter((record, index) => 
        selectedKeys.includes(getRowKey(record, index))
      )
      onAIAnalysis(selectedData)
    }
  }

  const leftFixedColumns = columns.filter(col => col.fixed === 'left')
  const rightFixedColumns = columns.filter(col => col.fixed === 'right')
  const normalColumns = columns.filter(col => !col.fixed)

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg overflow-hidden">
      <div className="p-4 border-b border-dark-border bg-dark-surface">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-dark-textSecondary" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value)
                  setCurrentPage(1)
                }}
                placeholder="搜索表格数据..."
                className="w-full pl-10 pr-4 py-2 bg-dark-card border border-dark-border rounded text-white text-sm focus:outline-none focus:ring-2 focus:ring-dark-accent"
              />
              {searchText && (
                <button
                  onClick={() => clearFilter()}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-dark-textSecondary hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              onClick={() => setFilterVisible(!filterVisible)}
              className={`px-4 py-2 rounded text-sm flex items-center gap-2 transition-colors ${
                filterVisible || Object.keys(filters).length > 0
                  ? 'bg-dark-accent text-white'
                  : 'bg-dark-card border border-dark-border text-dark-textSecondary hover:text-white'
              }`}
            >
              <Filter className="w-4 h-4" />
              筛选
              {Object.keys(filters).length > 0 && (
                <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                  {Object.keys(filters).length}
                </span>
              )}
            </button>
          </div>

          <div className="flex items-center gap-2">
            {onAIAnalysis && selectedKeys.length > 0 && (
              <button
                onClick={handleAIAnalysis}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded text-sm flex items-center gap-2 hover:from-purple-700 hover:to-blue-700 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                AI洞察 ({selectedKeys.length})
              </button>
            )}

            {onExport && (
              <button
                onClick={handleExport}
                className="px-4 py-2 bg-dark-card border border-dark-border text-dark-textSecondary rounded text-sm flex items-center gap-2 hover:text-white hover:border-dark-accent transition-colors"
              >
                <Download className="w-4 h-4" />
                导出
              </button>
            )}
          </div>
        </div>

        {filterVisible && (
          <div className="mt-4 p-4 bg-dark-card border border-dark-border rounded">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {columns.filter(col => col.filterable !== false).map(col => (
                <div key={col.key}>
                  <label className="block text-xs text-dark-textSecondary mb-1.5">
                    {col.title}
                  </label>
                  <input
                    type="text"
                    value={filters[col.key] || ''}
                    onChange={(e) => handleFilter(col.key, e.target.value)}
                    placeholder={`筛选 ${col.title}...`}
                    className="w-full px-3 py-1.5 bg-dark-surface border border-dark-border rounded text-white text-sm focus:outline-none focus:ring-2 focus:ring-dark-accent"
                  />
                </div>
              ))}
            </div>
            {Object.keys(filters).length > 0 && (
              <button
                onClick={() => clearFilter()}
                className="mt-3 text-xs text-dark-accent hover:text-dark-accentHover"
              >
                清除所有筛选
              </button>
            )}
          </div>
        )}

        <div className="mt-4 text-xs text-dark-textSecondary">
          共 {processedData.length} 条数据，当前显示第 {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, processedData.length)} 条
          {selectedKeys.length > 0 && (
            <span className="ml-3 text-dark-accent">
              已选择 {selectedKeys.length} 条
            </span>
          )}
        </div>
      </div>

      <div 
        ref={tableRef}
        className="overflow-x-auto overflow-y-auto"
        style={{ 
          maxHeight: 'calc(100vh - 400px)',
          position: 'relative',
          isolation: 'isolate'
        }}
      >
        <table className="w-full border-collapse" style={{ position: 'relative', zIndex: 0 }}>
          <thead className="bg-dark-surface sticky top-0" style={{ zIndex: 100 }}>
            <tr>
              <th 
                className="sticky left-0 bg-dark-surface border-b border-dark-border p-3 text-left"
                style={{ backgroundColor: '#1a1f3a', position: 'sticky', zIndex: 1000, left: 0 }}
              >
                <input
                  type="checkbox"
                  checked={selectedKeys.length === paginatedData.length && paginatedData.length > 0}
                  onChange={handleSelectAll}
                  className="w-4 h-4 rounded border-dark-border bg-dark-card text-dark-accent focus:ring-2 focus:ring-dark-accent"
                />
              </th>

              {leftFixedColumns.map((col, colIndex) => {
                // 计算左侧固定列的位置：复选框宽度(40px) + 前面所有固定列的宽度
                const leftOffset = 40 + leftFixedColumns.slice(0, colIndex).reduce((sum, c) => sum + (c.width || 150), 0)
                return (
                  <th
                    key={col.key}
                    className="sticky bg-dark-surface border-b border-dark-border p-3 text-left text-xs font-medium text-dark-textSecondary whitespace-nowrap"
                    style={{ 
                      width: col.width || 150,
                      left: `${leftOffset}px`,
                      backgroundColor: '#1a1f3a',
                      position: 'sticky',
                      zIndex: 1000
                    }}
                  >
                    <div className="flex items-center gap-2">
                      {col.title}
                      {col.sortable !== false && (
                        <button
                          onClick={() => handleSort(col.key)}
                          className="hover:text-white transition-colors"
                        >
                          <ArrowUpDown className="w-3 h-3" />
                        </button>
                      )}
                      {sortConfig?.key === col.key && (
                        sortConfig.direction === 'asc' ? (
                          <ChevronUp className="w-3 h-3 text-dark-accent" />
                        ) : (
                          <ChevronDown className="w-3 h-3 text-dark-accent" />
                        )
                      )}
                    </div>
                  </th>
                )
              })}

              {normalColumns.map(col => (
                <th
                  key={col.key}
                  className="bg-dark-surface border-b border-dark-border p-3 text-left text-xs font-medium text-dark-textSecondary whitespace-nowrap"
                  style={{ 
                    width: col.width || 150,
                    backgroundColor: '#1a1f3a'
                  }}
                >
                  <div className="flex items-center gap-2">
                    {col.title}
                    {col.sortable !== false && (
                      <button
                        onClick={() => handleSort(col.key)}
                        className="hover:text-white transition-colors"
                      >
                        <ArrowUpDown className="w-3 h-3" />
                      </button>
                    )}
                    {sortConfig?.key === col.key && (
                      sortConfig.direction === 'asc' ? (
                        <ChevronUp className="w-3 h-3 text-dark-accent" />
                      ) : (
                        <ChevronDown className="w-3 h-3 text-dark-accent" />
                      )
                    )}
                  </div>
                </th>
              ))}

              {rightFixedColumns.map((col, colIndex) => {
                // 计算右侧固定列的位置：从右往左累加宽度
                const rightOffset = rightFixedColumns.slice(colIndex + 1).reduce((sum, c) => sum + (c.width || 150), 0)
                return (
                  <th
                    key={col.key}
                    className="sticky bg-dark-surface border-b border-dark-border p-3 text-left text-xs font-medium text-dark-textSecondary whitespace-nowrap"
                    style={{ 
                      width: col.width || 150,
                      right: `${rightOffset}px`,
                      backgroundColor: '#1a1f3a',
                      position: 'sticky',
                      zIndex: 1000
                    }}
                  >
                    <div className="flex items-center gap-2">
                      {col.title}
                      {col.sortable !== false && (
                        <button
                          onClick={() => handleSort(col.key)}
                          className="hover:text-white transition-colors"
                        >
                          <ArrowUpDown className="w-3 h-3" />
                        </button>
                      )}
                      {sortConfig?.key === col.key && (
                        sortConfig.direction === 'asc' ? (
                          <ChevronUp className="w-3 h-3 text-dark-accent" />
                        ) : (
                          <ChevronDown className="w-3 h-3 text-dark-accent" />
                        )
                      )}
                    </div>
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody style={{ position: 'relative', zIndex: 0 }}>
            {loading ? (
              <tr>
                <td colSpan={columns.length + 1} className="p-8 text-center text-dark-textSecondary">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-dark-accent border-t-transparent rounded-full animate-spin"></div>
                    加载中...
                  </div>
                </td>
              </tr>
            ) : paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="p-8 text-center text-dark-textSecondary">
                  暂无数据
                </td>
              </tr>
            ) : (
              paginatedData.map((record, index) => {
                const key = getRowKey(record, index)
                const isSelected = selectedKeys.includes(key)
                return (
                  <tr
                    key={key}
                    onClick={() => onRowClick?.(record, index)}
                    className={`border-b border-dark-border transition-colors cursor-pointer group ${
                      isSelected ? 'bg-dark-surface/30' : ''
                    }`}
                    onMouseEnter={(e) => {
                      if (!isSelected) {
                        e.currentTarget.style.backgroundColor = 'rgba(30, 41, 59, 0.5)'
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isSelected) {
                        e.currentTarget.style.backgroundColor = 'transparent'
                      }
                    }}
                  >
                    <td 
                      className={`sticky left-0 border-r border-dark-border p-3 ${
                        isSelected ? 'bg-dark-surface/30' : 'bg-dark-card'
                      }`}
                      style={{
                        backgroundColor: isSelected ? 'rgba(30, 41, 59, 0.3)' : '#1a1f3a',
                        boxShadow: '2px 0 4px rgba(0, 0, 0, 0.1)',
                        position: 'sticky',
                        zIndex: 999,
                        left: 0
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleSelectRow(key)}
                        onClick={(e) => e.stopPropagation()}
                        className="w-4 h-4 rounded border-dark-border bg-dark-card text-dark-accent focus:ring-2 focus:ring-dark-accent"
                      />
                    </td>

                    {leftFixedColumns.map((col, colIndex) => {
                      // 计算左侧固定列的位置：复选框宽度(40px) + 前面所有固定列的宽度
                      const leftOffset = 40 + leftFixedColumns.slice(0, colIndex).reduce((sum, c) => sum + (c.width || 150), 0)
                      return (
                        <td
                          key={col.key}
                          className={`sticky border-r border-dark-border p-3 text-sm text-white ${
                            isSelected ? 'bg-dark-surface/30' : 'bg-dark-card'
                          }`}
                          style={{ 
                            width: col.width || 150,
                            left: `${leftOffset}px`,
                            backgroundColor: isSelected ? 'rgba(30, 41, 59, 0.3)' : '#1a1f3a',
                            boxShadow: '2px 0 4px rgba(0, 0, 0, 0.1)',
                            position: 'sticky',
                            zIndex: 999
                          }}
                        >
                          {col.render
                            ? col.render(col.dataIndex ? record[col.dataIndex] : record[col.key], record, index)
                            : col.dataIndex
                            ? record[col.dataIndex]
                            : record[col.key]}
                        </td>
                      )
                    })}

                    {normalColumns.map(col => (
                      <td
                        key={col.key}
                        className="p-3 text-sm text-white"
                        style={{ 
                          width: col.width || 150,
                          backgroundColor: isSelected ? 'rgba(30, 41, 59, 0.3)' : 'transparent',
                          position: 'relative',
                          zIndex: 0
                        }}
                      >
                        {col.render
                          ? col.render(col.dataIndex ? record[col.dataIndex] : record[col.key], record, index)
                          : col.dataIndex
                          ? record[col.dataIndex]
                          : record[col.key]}
                      </td>
                    ))}

                    {rightFixedColumns.map((col, colIndex) => {
                      // 计算右侧固定列的位置：从右往左累加宽度
                      const rightOffset = rightFixedColumns.slice(colIndex + 1).reduce((sum, c) => sum + (c.width || 150), 0)
                      return (
                        <td
                          key={col.key}
                          className={`sticky border-l border-dark-border p-3 text-sm text-white ${
                            isSelected ? 'bg-dark-surface/30' : 'bg-dark-card'
                          }`}
                          style={{ 
                            width: col.width || 150,
                            right: `${rightOffset}px`,
                            backgroundColor: isSelected ? 'rgba(30, 41, 59, 0.3)' : '#1a1f3a',
                            boxShadow: '-2px 0 4px rgba(0, 0, 0, 0.1)',
                            position: 'sticky',
                            zIndex: 999
                          }}
                        >
                          {col.render
                            ? col.render(col.dataIndex ? record[col.dataIndex] : record[col.key], record, index)
                            : col.dataIndex
                            ? record[col.dataIndex]
                            : record[col.key]}
                        </td>
                      )
                    })}
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="p-4 border-t border-dark-border bg-dark-surface flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm text-dark-textSecondary">每页显示：</span>
            {pagination.showSizeChanger && (
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value))
                  setCurrentPage(1)
                }}
                className="px-3 py-1 bg-dark-card border border-dark-border rounded text-white text-sm focus:outline-none focus:ring-2 focus:ring-dark-accent"
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 bg-dark-card border border-dark-border rounded text-sm text-white disabled:opacity-50 disabled:cursor-not-allowed hover:border-dark-accent transition-colors"
            >
              上一页
            </button>
            <span className="text-sm text-dark-textSecondary">
              第 {currentPage} / {totalPages} 页
            </span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 bg-dark-card border border-dark-border rounded text-sm text-white disabled:opacity-50 disabled:cursor-not-allowed hover:border-dark-accent transition-colors"
            >
              下一页
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
