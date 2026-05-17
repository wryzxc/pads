import { useState, useMemo } from 'react'
import { ChevronUp, ChevronDown, Search, RotateCcw, Database } from 'lucide-react'
import { ProjectData } from '../types'

interface DataPreviewTableProps {
  data: ProjectData | null
  loading: boolean
  onGenerate: () => void
  isExpanded: boolean
  onToggle: () => void
}

type SortDirection = 'asc' | 'desc' | null

export default function DataPreviewTable({
  data,
  loading,
  onGenerate,
  isExpanded,
  onToggle
}: DataPreviewTableProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortColumn, setSortColumn] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<SortDirection>(null)

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(prev => {
        if (prev === 'asc') return 'desc'
        if (prev === 'desc') return null
        return 'asc'
      })
    } else {
      setSortColumn(column)
      setSortDirection('asc')
    }
  }

  const filteredAndSortedData = useMemo(() => {
    if (!data) return []

    let result = [...data.preview]

    // 搜索过滤
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      result = result.filter(row =>
        data.columns.some(col =>
          String(row[col]).toLowerCase().includes(term)
        )
      )
    }

    // 排序
    if (sortColumn && sortDirection) {
      result.sort((a, b) => {
        const aVal = a[sortColumn]
        const bVal = b[sortColumn]

        if (aVal === null || aVal === undefined) return 1
        if (bVal === null || bVal === undefined) return -1

        const aStr = String(aVal)
        const bStr = String(bVal)

        // 尝试数字比较
        const aNum = parseFloat(aStr)
        const bNum = parseFloat(bStr)
        if (!isNaN(aNum) && !isNaN(bNum)) {
          return sortDirection === 'asc' ? aNum - bNum : bNum - aNum
        }

        // 字符串比较
        return sortDirection === 'asc'
          ? aStr.localeCompare(bStr)
          : bStr.localeCompare(aStr)
      })
    }

    return result
  }, [data, searchTerm, sortColumn, sortDirection])

  if (!data && !loading) {
    return (
      <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center space-x-2">
            <Database className="h-4 w-4 text-slate-400" />
            <span className="font-semibold text-white">数据预览</span>
          </div>
          <button
            onClick={onGenerate}
            className="px-3 py-1.5 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors"
          >
            生成数据
          </button>
        </div>
        <div className="text-center py-8 text-slate-500">
          <Database className="h-12 w-12 mx-auto mb-3 text-slate-600" />
          <p>点击"生成数据"开始练习</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <span className="ml-3 text-sm text-slate-400">生成数据中...</span>
        </div>
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
      {/* 头部 */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700">
        <div className="flex items-center space-x-3">
          <button
            onClick={onToggle}
            className="flex items-center space-x-2 text-white hover:text-slate-300 transition-colors"
          >
            <Database className="h-4 w-4" />
            <span className="font-semibold">原始数据（前10行）</span>
            {isExpanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          <span className="text-xs text-slate-500">
            {data.data.length} 行 × {data.columns.length} 列
          </span>
        </div>
        <button
          onClick={onGenerate}
          className="flex items-center space-x-1 px-2 py-1 bg-slate-700 text-slate-300 rounded text-xs hover:bg-slate-600 transition-colors"
        >
          <RotateCcw className="h-3 w-3" />
          <span>换一换</span>
        </button>
      </div>

      {/* 内容 */}
      {isExpanded && (
        <div className="p-4">
          {/* 搜索 */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="搜索数据..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-700 border border-slate-600 rounded text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* 表格 */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-700">
              <thead className="bg-slate-750">
                <tr>
                  {data.columns.map(col => (
                    <th
                      key={col}
                      onClick={() => handleSort(col)}
                      className="px-3 py-2 text-left text-xs font-medium text-slate-400 uppercase tracking-wider cursor-pointer hover:text-white hover:bg-slate-700/50 transition-all duration-150 select-none"
                    >
                      <div className="flex items-center space-x-1">
                        <span>{col}</span>
                        {sortColumn === col && (
                          <span>
                            {sortDirection === 'asc' ? (
                              <ChevronUp className="h-3 w-3" />
                            ) : sortDirection === 'desc' ? (
                              <ChevronDown className="h-3 w-3" />
                            ) : null}
                          </span>
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {filteredAndSortedData.map((row, index) => (
                  <tr key={index} className="hover:bg-slate-700/50 transition-colors duration-150">
                    {data.columns.map(col => (
                      <td
                        key={col}
                        className={`px-3 py-2 whitespace-nowrap text-xs ${
                          row[col] === null || row[col] === undefined || row[col] === ''
                            ? 'text-red-400 italic'
                            : 'text-slate-300'
                        }`}
                      >
                        {row[col] !== null && row[col] !== undefined && row[col] !== ''
                          ? String(row[col]).substring(0, 30)
                          : 'NULL'
                        }
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredAndSortedData.length === 0 && (
            <div className="text-center py-4 text-slate-500 text-sm">
              没有找到匹配的数据
            </div>
          )}

          <div className="mt-2 text-xs text-slate-500 text-center">
            显示前 {filteredAndSortedData.length} 行，共 {data.data.length} 行
            {searchTerm && ` (过滤后)`}
          </div>
        </div>
      )}
    </div>
  )
}