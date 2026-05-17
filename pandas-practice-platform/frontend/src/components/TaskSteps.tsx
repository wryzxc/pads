import { useState } from 'react'
import { ChevronDown, ChevronRight, CheckCircle, Circle, Loader2, Lightbulb, Route, Clock, AlertCircle, BookOpen, Eye, EyeOff } from 'lucide-react'
import { TaskStep } from '../types'

interface TaskStepsProps {
  steps: TaskStep[]
  currentStep: number
  completedSteps: number[]
  onStepChange: (step: number) => void
  isExpanded: boolean
  onToggle: () => void
  learningPath?: string[] | any[]
  estimatedTimePerStep?: string[]
  commonPitfalls?: string[] | any[]
}

export default function TaskSteps({
  steps,
  currentStep,
  completedSteps,
  onStepChange,
  isExpanded,
  onToggle,
  learningPath,
  estimatedTimePerStep,
  commonPitfalls
}: TaskStepsProps) {
  const [showHint, setShowHint] = useState<number | null>(null)
  const [showPath, setShowPath] = useState(false)
  const [showSolution, setShowSolution] = useState<number | null>(null)
  const [attemptCount, setAttemptCount] = useState<Record<number, number>>({})

  const getStepStatus = (index: number) => {
    if (completedSteps.includes(steps[index]?.id)) return 'completed'
    if (currentStep === index) return 'active'
    return 'pending'
  }

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
      {/* 标题栏 */}
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 py-3 bg-slate-750 hover:bg-slate-700 transition-colors"
      >
        <div className="flex items-center space-x-2">
          <span className="text-lg">📋</span>
          <span className="font-semibold text-white">分步任务</span>
          <span className="text-xs text-slate-400">
            ({completedSteps.length}/{steps.length})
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
        <div className="px-4 py-3">
          {/* 学习路径 */}
          {learningPath && learningPath.length > 0 && (
            <div className="mb-4">
              <button
                onClick={() => setShowPath(!showPath)}
                className="flex items-center space-x-2 text-sm text-slate-300 hover:text-white transition-colors mb-2"
              >
                <Route className="h-4 w-4 text-purple-400" />
                <span>学习路径</span>
                {showPath ? (
                  <ChevronDown className="h-3 w-3" />
                ) : (
                  <ChevronRight className="h-3 w-3" />
                )}
              </button>
              
              {showPath && (
                <div className="bg-slate-700/50 rounded-lg p-3">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="flex-1 h-px bg-slate-600"></div>
                    <span className="text-xs text-slate-400">推荐学习顺序</span>
                    <div className="flex-1 h-px bg-slate-600"></div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {learningPath.map((step, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded text-xs ${
                          index === currentStep ? 'bg-blue-600 text-white' :
                          index < currentStep ? 'bg-green-600 text-white' :
                          'bg-slate-600 text-slate-300'
                        }`}>
                          {index + 1}. {step}
                        </span>
                        {index < learningPath.length - 1 && (
                          <span className="text-slate-500">→</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 步骤列表 */}
          <div className="space-y-2">
            {steps.map((step, index) => {
              const status = getStepStatus(index)
              const isExpanded = currentStep === index
              const showStepHint = showHint === step.id
              const stepTime = estimatedTimePerStep?.[index]

              return (
                <div
                  key={step.id}
                  className={`rounded-lg border transition-all ${
                    status === 'active'
                      ? 'border-blue-500 bg-blue-900/20'
                      : status === 'completed'
                      ? 'border-green-700 bg-green-900/10'
                      : 'border-slate-700 bg-slate-750'
                  }`}
                >
                  {/* 步骤头部 */}
                  <button
                    onClick={() => onStepChange(index)}
                    className="w-full flex items-center space-x-3 p-3 text-left hover:bg-slate-700/50 transition-colors duration-200 rounded-lg"
                  >
                    {/* 状态图标 */}
                    <div className="flex-shrink-0">
                      {status === 'completed' ? (
                        <CheckCircle className="h-5 w-5 text-green-400" />
                      ) : status === 'active' ? (
                        <Loader2 className="h-5 w-5 text-blue-400 animate-spin" />
                      ) : (
                        <Circle className="h-5 w-5 text-slate-500" />
                      )}
                    </div>

                    {/* 步骤编号和标题 */}
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className={`text-xs font-mono px-1.5 py-0.5 rounded ${
                          status === 'active'
                            ? 'bg-blue-600 text-white'
                            : status === 'completed'
                            ? 'bg-green-600 text-white'
                            : 'bg-slate-600 text-slate-300'
                        }`}>
                          {index + 1}
                        </span>
                        <span className={`text-sm font-medium ${
                          status === 'active'
                            ? 'text-blue-300'
                            : status === 'completed'
                            ? 'text-green-300'
                            : 'text-slate-400'
                        }`}>
                          {step.title}
                        </span>
                      </div>
                      {stepTime && (
                        <div className="flex items-center space-x-1 mt-1">
                          <Clock className="h-3 w-3 text-slate-500" />
                          <span className="text-xs text-slate-500">预计 {stepTime}</span>
                        </div>
                      )}
                    </div>
                  </button>

                  {/* 展开的子任务 */}
                  {isExpanded && (
                    <div className="px-3 pb-3">
                      <p className="text-sm text-slate-300 mb-3">{step.description}</p>

                      {/* 子任务检查点 */}
                      <div className="space-y-1 mb-3">
                        <h4 className="text-xs font-semibold text-slate-400 mb-1">检查点</h4>
                        {step.validation.map((check, checkIndex) => (
                          <div
                            key={checkIndex}
                            className="flex items-center space-x-2 text-xs text-slate-400"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-slate-500"></div>
                            <span>{check}</span>
                          </div>
                        ))}
                      </div>

                      {/* 提示按钮 */}
                      <button
                        onClick={() => setShowHint(showStepHint ? null : step.id)}
                        className="flex items-center space-x-1 text-xs text-yellow-500 hover:text-yellow-400 transition-colors"
                      >
                        <Lightbulb className="h-3 w-3" />
                        <span>{showStepHint ? '隐藏提示' : '当前步骤提示'}</span>
                      </button>

                      {showStepHint && (
                        <div className="mt-2 p-2 bg-yellow-900/20 border border-yellow-700/50 rounded">
                          <p className="text-xs text-yellow-300">{step.hint}</p>
                        </div>
                      )}

                      {/* 查看答案按钮 */}
                      {step.solution && (
                        <div className="mt-3">
                          <button
                            onClick={() => {
                              const newAttemptCount = { ...attemptCount, [step.id]: (attemptCount[step.id] || 0) + 1 }
                              setAttemptCount(newAttemptCount)
                              setShowSolution(showSolution === step.id ? null : step.id)
                            }}
                            className="flex items-center space-x-1 text-xs text-emerald-500 hover:text-emerald-400 transition-colors"
                          >
                            <BookOpen className="h-3 w-3" />
                            <span>{showSolution === step.id ? '隐藏答案' : '查看答案'}</span>
                            {showSolution !== step.id && (attemptCount[step.id] || 0) === 0 && (
                              <span className="ml-1 text-[10px] bg-emerald-900/50 px-1.5 py-0.5 rounded text-emerald-400">
                                建议先尝试
                              </span>
                            )}
                          </button>

                          {showSolution === step.id && (
                            <div className="mt-2 space-y-3">
                              {/* 参考代码 */}
                              <div className="p-3 bg-emerald-900/20 border border-emerald-700/50 rounded">
                                <div className="flex items-center space-x-2 mb-2">
                                  <Eye className="h-3 w-3 text-emerald-400" />
                                  <span className="text-xs font-semibold text-emerald-300">参考代码</span>
                                </div>
                                <pre className="text-xs text-emerald-200 font-mono whitespace-pre-wrap overflow-x-auto">
                                  {step.solution}
                                </pre>
                              </div>

                              {/* 解析说明 */}
                              {step.explanation && (
                                <div className="p-3 bg-blue-900/20 border border-blue-700/50 rounded">
                                  <div className="flex items-center space-x-2 mb-2">
                                    <BookOpen className="h-3 w-3 text-blue-400" />
                                    <span className="text-xs font-semibold text-blue-300">思路解析</span>
                                  </div>
                                  <p className="text-xs text-blue-200 leading-relaxed">
                                    {step.explanation}
                                  </p>
                                </div>
                              )}

                              {/* 尝试次数提示 */}
                              {(attemptCount[step.id] || 0) > 0 && (
                                <div className="flex items-center space-x-1 text-[10px] text-slate-500">
                                  <EyeOff className="h-3 w-3" />
                                  <span>你已在当前步骤尝试了 {(attemptCount[step.id] || 0)} 次</span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* 常见陷阱 */}
          {commonPitfalls && commonPitfalls.length > 0 && (
            <div className="mt-4 bg-slate-700/50 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-2">
                <AlertCircle className="h-4 w-4 text-red-400" />
                <span className="text-sm font-semibold text-red-300">常见陷阱</span>
              </div>
              <ul className="space-y-1">
                {commonPitfalls.map((pitfall, index) => (
                  <li key={index} className="text-xs text-slate-300 flex items-start space-x-2">
                    <span className="text-red-400 mt-0.5">⚠</span>
                    <span>{pitfall}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  )
}