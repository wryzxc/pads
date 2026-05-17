import { useState } from 'react'
import { ChevronDown, ChevronRight, BookOpen } from 'lucide-react'

interface KnowledgePoint {
  id: string
  title: string
  level: number
  parentId?: string
  description?: string
  example?: string
  keyPoints?: string[]
  commonMistakes?: string[]
}

interface KnowledgeTagsProps {
  knowledgePoints: KnowledgePoint[]
  isExpanded: boolean
  onToggle: () => void
}

export default function KnowledgeTags({ knowledgePoints, isExpanded, onToggle }: KnowledgeTagsProps) {
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set(['1', '2', '3']))
  const [selectedPoint, setSelectedPoint] = useState<KnowledgePoint | null>(null)

  const toggleNode = (id: string) => {
    setExpandedNodes(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  // 构建树形结构
  const buildTree = (points: KnowledgePoint[], parentId?: string) => {
    return points.filter(p => p.parentId === parentId)
  }

  const renderNode = (point: KnowledgePoint, allPoints: KnowledgePoint[]) => {
    const children = buildTree(allPoints, point.id)
    const hasChildren = children.length > 0
    const isExpanded = expandedNodes.has(point.id)
    const paddingLeft = point.level * 16

    return (
      <div key={point.id}>
        <div
          className="flex items-start space-x-2 py-2 px-2 rounded hover:bg-slate-700/50 cursor-pointer transition-colors"
          style={{ paddingLeft: `${paddingLeft + 8}px` }}
          onClick={() => {
            if (hasChildren) {
              toggleNode(point.id)
            }
            setSelectedPoint(point)
          }}
        >
          {hasChildren && (
            <span className="text-slate-400 mt-0.5">
              {isExpanded ? (
                <ChevronDown className="h-3 w-3" />
              ) : (
                <ChevronRight className="h-3 w-3" />
              )}
            </span>
          )}
          {!hasChildren && <span className="w-3" />}
          
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono text-blue-400">{point.id}</span>
              <span className="text-sm text-slate-200 font-medium">{point.title}</span>
            </div>
          </div>
        </div>

        {hasChildren && isExpanded && (
          <div className="border-l border-slate-700 ml-4">
            {children.map(child => renderNode(child, allPoints))}
          </div>
        )}
      </div>
    )
  }

  const rootPoints = buildTree(knowledgePoints)

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
      {/* 标题栏 */}
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 py-3 bg-slate-750 hover:bg-slate-700 transition-colors"
      >
        <div className="flex items-center space-x-2">
          <span className="text-lg">📘</span>
          <span className="font-semibold text-white">核心知识点</span>
          <span className="text-xs text-slate-400">({knowledgePoints.length})</span>
        </div>
        {isExpanded ? (
          <ChevronDown className="h-4 w-4 text-slate-400" />
        ) : (
          <ChevronRight className="h-4 w-4 text-slate-400" />
        )}
      </button>

      {/* 内容 */}
      {isExpanded && (
        <div className="px-2 py-3">
          {/* 知识点树 */}
          <div className="space-y-1 mb-4">
            {rootPoints.map(point => renderNode(point, knowledgePoints))}
          </div>

          {/* 选中知识点的详细说明 */}
          {selectedPoint && (
            <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
              <div className="flex items-center space-x-2 mb-3">
                <BookOpen className="h-4 w-4 text-blue-400" />
                <span className="text-sm font-semibold text-white">
                  {selectedPoint.id} {selectedPoint.title}
                </span>
              </div>
              
              <div className="space-y-3">
                {/* 功能说明 */}
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 mb-1">功能说明</h4>
                  <p className="text-sm text-slate-300">{selectedPoint.description}</p>
                </div>

                {/* 代码示例 */}
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 mb-1">代码示例</h4>
                  <div className="bg-slate-800 rounded p-2">
                    <code className="text-xs text-green-300 font-mono">{selectedPoint.example}</code>
                  </div>
                </div>

                {/* 关键要点 */}
                {selectedPoint.keyPoints && selectedPoint.keyPoints.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold text-slate-400 mb-1">关键要点</h4>
                    <ul className="space-y-1">
                      {selectedPoint.keyPoints.map((point, index) => (
                        <li key={index} className="text-xs text-slate-300 flex items-start space-x-2">
                          <span className="text-blue-400 mt-0.5">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* 常见错误 */}
                {selectedPoint.commonMistakes && selectedPoint.commonMistakes.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold text-red-400 mb-1">常见错误</h4>
                    <ul className="space-y-1">
                      {selectedPoint.commonMistakes.map((mistake, index) => (
                        <li key={index} className="text-xs text-red-300 flex items-start space-x-2">
                          <span className="text-red-400 mt-0.5">⚠</span>
                          <span>{mistake}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {!selectedPoint && (
            <p className="text-xs text-slate-500 text-center py-4">
              点击知识点查看详细说明和示例
            </p>
          )}
        </div>
      )}
    </div>
  )
}