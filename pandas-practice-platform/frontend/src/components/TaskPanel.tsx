import { useState } from 'react'
import { ChevronDown, ChevronRight, CheckCircle, Circle, Lightbulb, BookOpen } from 'lucide-react'
import { TaskStep } from '../types'

interface TaskPanelProps {
  projectTitle: string
  projectDescription: string
  steps: TaskStep[]
  currentStep: number
  completedSteps: number[]
  onStepChange: (step: number) => void
  skills: string[]
}

export default function TaskPanel({
  projectTitle,
  projectDescription,
  steps,
  currentStep,
  completedSteps,
  onStepChange,
  skills
}: TaskPanelProps) {
  const [expandedSteps, setExpandedSteps] = useState<number[]>([0])
  const [showHint, setShowHint] = useState(false)

  const toggleStep = (stepId: number) => {
    setExpandedSteps(prev =>
      prev.includes(stepId)
        ? prev.filter(id => id !== stepId)
        : [...prev, stepId]
    )
  }

  return (
    <div className="h-full flex flex-col bg-white border-r border-gray-200">
      {/* 项目标题 */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-bold text-gray-900">{projectTitle}</h2>
        <p className="text-sm text-gray-600 mt-1">{projectDescription}</p>
      </div>

      {/* 任务步骤列表 */}
      <div className="flex-1 overflow-y-auto p-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
          任务步骤
        </h3>
        <div className="space-y-2">
          {steps.map((step, index) => {
            const isCompleted = completedSteps.includes(step.id)
            const isCurrent = currentStep === index
            const isExpanded = expandedSteps.includes(step.id)

            return (
              <div
                key={step.id}
                className={`rounded-lg border transition-all ${
                  isCurrent
                    ? 'border-primary-500 bg-primary-50'
                    : isCompleted
                    ? 'border-green-200 bg-green-50'
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <button
                  onClick={() => {
                    toggleStep(step.id)
                    onStepChange(index)
                  }}
                  className="w-full flex items-center space-x-3 p-3 text-left"
                >
                  {isCompleted ? (
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  ) : (
                    <Circle className={`h-5 w-5 flex-shrink-0 ${
                      isCurrent ? 'text-primary-500' : 'text-gray-400'
                    }`} />
                  )}
                  <span className={`flex-1 text-sm font-medium ${
                    isCurrent ? 'text-primary-900' : 'text-gray-700'
                  }`}>
                    步骤 {step.id}: {step.title}
                  </span>
                  {isExpanded ? (
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  )}
                </button>

                {isExpanded && (
                  <div className="px-3 pb-3">
                    <p className="text-sm text-gray-600 mb-2">{step.description}</p>
                    
                    {/* 提示按钮 */}
                    <button
                      onClick={() => setShowHint(!showHint)}
                      className="flex items-center space-x-1 text-xs text-yellow-600 hover:text-yellow-700"
                    >
                      <Lightbulb className="h-3 w-3" />
                      <span>{showHint ? '隐藏提示' : '查看提示'}</span>
                    </button>
                    
                    {showHint && (
                      <div className="mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs text-yellow-800">
                        {step.hint}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* 技能标签 */}
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
            涵盖技术
          </h3>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* 帮助文档 */}
        <div className="mt-6 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <BookOpen className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-800">常用参考</span>
          </div>
          <ul className="text-xs text-blue-700 space-y-1">
            <li>• df.head() - 查看前5行</li>
            <li>• df.info() - 数据类型信息</li>
            <li>• df.describe() - 统计摘要</li>
            <li>• str.replace() - 字符串替换</li>
            <li>• pd.to_datetime() - 日期转换</li>
          </ul>
        </div>
      </div>
    </div>
  )
}