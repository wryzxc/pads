import { useState, useEffect } from 'react'
import { ChevronDown, ChevronRight, CheckCircle, Circle, Target, Lightbulb, BookOpen } from 'lucide-react'

interface ObjectiveDetail {
  id: string
  text: string
  completed?: boolean
  description?: string
  example?: string
  keyConcepts?: string[]
  practicalTips?: string[]
}

interface LearningObjectivesProps {
  objectives: ObjectiveDetail[]
  completedObjectives: string[]
  isExpanded: boolean
  onToggle: () => void
  projectTitle?: string
  difficulty: string
  estimatedTime: string
  prerequisites: string[]
}

export default function LearningObjectives({
  objectives,
  completedObjectives,
  isExpanded,
  onToggle,
  difficulty,
  estimatedTime,
  prerequisites
}: LearningObjectivesProps) {
  const [selectedObjective, setSelectedObjective] = useState<ObjectiveDetail | null>(null)
  const [animatedItems, setAnimatedItems] = useState<string[]>([])

  useEffect(() => {
    const newCompleted = completedObjectives.filter(id => !animatedItems.includes(id))
    if (newCompleted.length > 0) {
      setAnimatedItems(prev => [...prev, ...newCompleted])
    }
  }, [completedObjectives, animatedItems])

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
      {/* 标题栏 */}
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 py-3 bg-slate-750 hover:bg-slate-700 transition-colors"
      >
        <div className="flex items-center space-x-2">
          <span className="text-lg">🎯</span>
          <span className="font-semibold text-white">学习目标</span>
          <span className="text-xs text-slate-400">
            ({completedObjectives.length}/{objectives.length})
          </span>
        </div>
        {isExpanded ? (
          <ChevronDown className="h-4 w-4 text-slate-400" />
        ) : (
          <ChevronRight className="h-4 w-4 text-slate-400" />
        )}
      </button>

      {/* 内容 */}
      {isExpanded && (
        <div className="px-4 py-3 space-y-4">
          {/* 项目概览 */}
          <div className="bg-slate-700/50 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-2">
              <Target className="h-4 w-4 text-blue-400" />
              <span className="text-sm font-semibold text-white">项目概览</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex items-center space-x-1">
                <span className="text-slate-400">难度:</span>
                <span className={`px-1.5 py-0.5 rounded ${
                  difficulty === '入门' ? 'bg-green-900 text-green-300' :
                  difficulty === '中级' ? 'bg-yellow-900 text-yellow-300' :
                  'bg-red-900 text-red-300'
                }`}>{difficulty}</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-slate-400">预计时间:</span>
                <span className="text-slate-300">{estimatedTime}</span>
              </div>
            </div>
          </div>

          {/* 前置要求 */}
          {prerequisites.length > 0 && (
            <div className="bg-slate-700/50 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-2">
                <BookOpen className="h-4 w-4 text-yellow-400" />
                <span className="text-sm font-semibold text-white">前置要求</span>
              </div>
              <ul className="space-y-1">
                {prerequisites.map((prereq, index) => (
                  <li key={index} className="text-xs text-slate-300 flex items-start space-x-2">
                    <span className="text-yellow-400 mt-0.5">📋</span>
                    <span>{prereq}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 学习目标列表 */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              具体目标
            </h3>
            {objectives.map((objective) => {
              const isCompleted = completedObjectives.includes(objective.id)
              const isAnimated = animatedItems.includes(objective.id)
              const isSelected = selectedObjective?.id === objective.id

              return (
                <div
                  key={objective.id}
                  className={`rounded-lg border transition-all ${
                    isCompleted ? 'border-green-700 bg-green-900/10' :
                    isSelected ? 'border-blue-500 bg-blue-900/20' :
                    'border-slate-700 bg-slate-750'
                  } ${isAnimated ? 'animate-pulse' : ''}`}
                >
                  {/* 目标头部 */}
                  <button
                    onClick={() => setSelectedObjective(isSelected ? null : objective)}
                    className="w-full flex items-start space-x-3 p-3 text-left"
                  >
                    {isCompleted ? (
                      <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="h-5 w-5 text-slate-500 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <span className={`text-sm ${
                        isCompleted ? 'text-green-300 line-through' :
                        isSelected ? 'text-blue-300' :
                        'text-slate-300'
                      }`}>
                        {objective.text}
                      </span>
                    </div>
                    {isSelected ? (
                      <ChevronDown className="h-4 w-4 text-slate-400" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-slate-400" />
                    )}
                  </button>

                  {/* 展开详情 */}
                  {isSelected && (
                    <div className="px-3 pb-3 space-y-3">
                      {/* 目标说明 */}
                      <div>
                        <h4 className="text-xs font-semibold text-slate-400 mb-1">目标说明</h4>
                        <p className="text-xs text-slate-300">{objective.description}</p>
                      </div>

                      {/* 实际案例 */}
                      <div>
                        <h4 className="text-xs font-semibold text-slate-400 mb-1">实际案例</h4>
                        <div className="bg-slate-800 rounded p-2">
                          <p className="text-xs text-slate-300">{objective.example}</p>
                        </div>
                      </div>

                      {/* 关键概念 */}
                      {objective.keyConcepts && objective.keyConcepts.length > 0 && (
                        <div>
                          <h4 className="text-xs font-semibold text-slate-400 mb-1">关键概念</h4>
                          <div className="flex flex-wrap gap-1">
                            {objective.keyConcepts.map((concept, index) => (
                              <span
                                key={index}
                                className="px-2 py-0.5 bg-blue-900/30 text-blue-300 rounded text-xs"
                              >
                                {concept}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 实践技巧 */}
                      {objective.practicalTips && objective.practicalTips.length > 0 && (
                        <div>
                          <h4 className="text-xs font-semibold text-slate-400 mb-1 flex items-center space-x-1">
                            <Lightbulb className="h-3 w-3 text-yellow-400" />
                            <span>实践技巧</span>
                          </h4>
                          <ul className="space-y-1">
                            {objective.practicalTips.map((tip, index) => (
                              <li key={index} className="text-xs text-slate-300 flex items-start space-x-2">
                                <span className="text-yellow-400 mt-0.5">💡</span>
                                <span>{tip}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}