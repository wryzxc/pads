import { useState } from 'react'
import { ChevronDown, ChevronUp, Database, BarChart3 } from 'lucide-react'
import { ProjectData } from '../types'

interface DataPreviewProps {
  data: ProjectData | null
  loading: boolean
  onGenerate: () => void
}

export default function DataPreview({ data, loading, onGenerate }: DataPreviewProps) {
  const [isExpanded, setIsExpanded] = useState(true)
  const [showStats, setShowStats] = useState(false)

  if (!data && !loading) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Database className="h-5 w-5 text-gray-400" />
            <span className="text-sm font-medium text-gray-700">数据预览</span>
          </div>
          <button
            onClick={onGenerate}
            className="px-3 py-1.5 text-sm bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors"
          >
            生成数据
          </button>
        </div>
        <div className="text-center py-8 text-gray-500">
          <Database className="h-12 w-12 mx-auto mb-3 text-gray-300" />
          <p>点击"生成数据"开始练习</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <span className="ml-3 text-sm text-gray-600">生成数据中...</span>
        </div>
      </div>
    )
  }

  if (!data) return null

  // 计算缺失值统计
  const missingStats = data.columns.map(col => {
    const nullCount = data.data.filter(row => row[col] === null || row[col] === undefined || row[col] === '').length
    return { column: col, nullCount, total: data.data.length }
  })

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      {/* 头部 */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-gray-900"
          >
            {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
            <Database className="h-4 w-4" />
            <span>数据预览</span>
          </button>
          <span className="text-xs text-gray-500">
            {data.data.length} 行 × {data.columns.length} 列 | 种子: {data.seed}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowStats(!showStats)}
            className={`flex items-center space-x-1 px-2 py-1 text-xs rounded transition-colors ${
              showStats ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <BarChart3 className="h-3 w-3" />
            <span>统计</span>
          </button>
          <button
            onClick={onGenerate}
            className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded hover:bg-gray-200 transition-colors"
          >
            换数据
          </button>
        </div>
      </div>

      {/* 内容区 */}
      {isExpanded && (
        <div className="p-4">
          {/* 数据统计 */}
          {showStats && (
            <div className="mb-4 p-3 bg-gray-50 rounded-lg">
              <h4 className="text-xs font-semibold text-gray-700 mb-2">缺失值统计</h4>
              <div className="grid grid-cols-2 gap-2">
                {missingStats.map(stat => (
                  <div key={stat.column} className="flex justify-between text-xs">
                    <span className="text-gray-600">{stat.column}:</span>
                    <span className={stat.nullCount > 0 ? 'text-red-600' : 'text-green-600'}>
                      {stat.nullCount}/{stat.total} 缺失
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 数据表格 */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {data.columns.map(col => (
                    <th
                      key={col}
                      className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {data.preview.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    {data.columns.map(col => (
                      <td
                        key={col}
                        className={`px-3 py-2 whitespace-nowrap text-xs ${
                          row[col] === null || row[col] === undefined || row[col] === ''
                            ? 'text-red-400 italic'
                            : 'text-gray-900'
                        }`}
                      >
                        {row[col] !== null && row[col] !== undefined && row[col] !== ''
                          ? String(row[col]).substring(0, 50)
                          : 'NULL'
                        }
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-2 text-xs text-gray-500 text-center">
            显示前 {data.preview.length} 行，共 {data.data.length} 行
          </div>
        </div>
      )}
    </div>
  )
}