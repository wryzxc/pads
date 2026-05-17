import { useState } from 'react'
import { ChevronDown, ChevronRight, BookOpen, FileText, MapPin, Users, Database, AlertTriangle } from 'lucide-react'

interface DataDictionaryItem {
  column: string
  type?: string
  description?: string
  meaning?: string
  dirtyFeatures?: string | string[]
  dataType?: string
  example?: string
}

interface BackgroundStoryProps {
  story: string
  task: string
  dataDictionary: DataDictionaryItem[]
  isExpanded: boolean
  onToggle: () => void
  businessContext?: string
  stakeholders?: string[]
  keyChallenges?: string[]
  successCriteria?: string[]
}

export default function BackgroundStory({
  story,
  task,
  dataDictionary,
  isExpanded,
  onToggle,
  businessContext,
  stakeholders,
  keyChallenges,
  successCriteria
}: BackgroundStoryProps) {
  const [activeTab, setActiveTab] = useState<'story' | 'dictionary' | 'context'>('story')

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
      {/* 标题栏 */}
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 py-3 bg-slate-750 hover:bg-slate-700 transition-colors"
      >
        <div className="flex items-center space-x-2">
          <span className="text-lg">📖</span>
          <span className="font-semibold text-white">背景描述</span>
        </div>
        {isExpanded ? (
          <ChevronDown className="h-4 w-4 text-slate-400" />
        ) : (
          <ChevronRight className="h-4 w-4 text-slate-400" />
        )}
      </button>

      {/* 内容 */}
      {isExpanded && (
        <div className="px-4 py-3">
          {/* 标签页切换 */}
          <div className="flex space-x-1 mb-4 bg-slate-700 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('story')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded text-sm transition-colors ${
                activeTab === 'story'
                  ? 'bg-slate-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BookOpen className="h-3 w-3" />
              <span>场景故事</span>
            </button>
            <button
              onClick={() => setActiveTab('context')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded text-sm transition-colors ${
                activeTab === 'context'
                  ? 'bg-slate-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <MapPin className="h-3 w-3" />
              <span>业务背景</span>
            </button>
            <button
              onClick={() => setActiveTab('dictionary')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded text-sm transition-colors ${
                activeTab === 'dictionary'
                  ? 'bg-slate-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileText className="h-3 w-3" />
              <span>数据字典</span>
            </button>
          </div>

          {/* 场景故事 */}
          {activeTab === 'story' && (
            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <BookOpen className="h-4 w-4 text-blue-400" />
                  <h4 className="text-sm font-semibold text-blue-300">场景故事</h4>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{story}</p>
              </div>
              
              <div className="bg-slate-700/50 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <FileText className="h-4 w-4 text-green-400" />
                  <h4 className="text-sm font-semibold text-green-300">你的任务</h4>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{task}</p>
              </div>

              {/* 成功标准 */}
              {successCriteria && successCriteria.length > 0 && (
                <div className="bg-slate-700/50 rounded-lg p-3">
                  <div className="flex items-center space-x-2 mb-2">
                    <Database className="h-4 w-4 text-purple-400" />
                    <h4 className="text-sm font-semibold text-purple-300">成功标准</h4>
                  </div>
                  <ul className="space-y-1">
                    {successCriteria.map((criteria, index) => (
                      <li key={index} className="text-xs text-slate-300 flex items-start space-x-2">
                        <span className="text-purple-400 mt-0.5">✓</span>
                        <span>{criteria}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* 业务背景 */}
          {activeTab === 'context' && (
            <div className="space-y-4">
              {businessContext && (
                <div className="bg-slate-700/50 rounded-lg p-3">
                  <div className="flex items-center space-x-2 mb-2">
                    <MapPin className="h-4 w-4 text-orange-400" />
                    <h4 className="text-sm font-semibold text-orange-300">业务背景</h4>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{businessContext}</p>
                </div>
              )}

              {/* 利益相关者 */}
              {stakeholders && stakeholders.length > 0 && (
                <div className="bg-slate-700/50 rounded-lg p-3">
                  <div className="flex items-center space-x-2 mb-2">
                    <Users className="h-4 w-4 text-cyan-400" />
                    <h4 className="text-sm font-semibold text-cyan-300">利益相关者</h4>
                  </div>
                  <ul className="space-y-1">
                    {stakeholders.map((stakeholder, index) => (
                      <li key={index} className="text-xs text-slate-300 flex items-start space-x-2">
                        <span className="text-cyan-400 mt-0.5">👤</span>
                        <span>{stakeholder}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 关键挑战 */}
              {keyChallenges && keyChallenges.length > 0 && (
                <div className="bg-slate-700/50 rounded-lg p-3">
                  <div className="flex items-center space-x-2 mb-2">
                    <AlertTriangle className="h-4 w-4 text-red-400" />
                    <h4 className="text-sm font-semibold text-red-300">关键挑战</h4>
                  </div>
                  <ul className="space-y-1">
                    {keyChallenges.map((challenge, index) => (
                      <li key={index} className="text-xs text-slate-300 flex items-start space-x-2">
                        <span className="text-red-400 mt-0.5">⚠</span>
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* 数据字典 */}
          {activeTab === 'dictionary' && (
            <div className="space-y-3">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-700">
                  <thead className="bg-slate-750">
                    <tr>
                      <th className="px-3 py-2 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                        列名
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                        含义
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                        数据类型
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                        示例值
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                        脏数据特征
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700">
                    {dataDictionary.map((item, index) => (
                      <tr key={index} className="hover:bg-slate-750">
                        <td className="px-3 py-2 whitespace-nowrap text-xs font-mono text-blue-300">
                          {item.column}
                        </td>
                        <td className="px-3 py-2 text-xs text-slate-300">
                          {item.meaning}
                        </td>
                        <td className="px-3 py-2 whitespace-nowrap text-xs text-green-300">
                          {item.dataType}
                        </td>
                        <td className="px-3 py-2 text-xs text-yellow-300">
                          {item.example}
                        </td>
                        <td className="px-3 py-2 text-xs text-red-300">
                          {item.dirtyFeatures}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="bg-slate-700/50 rounded-lg p-3">
                <h4 className="text-xs font-semibold text-slate-400 mb-2">数据说明</h4>
                <p className="text-xs text-slate-300">
                  上表展示了数据集中各字段的详细信息。请注意"脏数据特征"列，这些是在实际业务场景中常见的数据质量问题。
                  你的任务就是使用 Pandas 技术将这些脏数据清洗为标准格式。
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}