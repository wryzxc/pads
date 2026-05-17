import { Link } from 'react-router-dom'
import { Database, RotateCcw, Lightbulb, ChevronLeft } from 'lucide-react'

interface TopNavProps {
  projectTitle: string
  projectNumber: number
  totalProjects: number
  currentStep: number
  totalSteps: number
  completedSteps: number[]
  onResetData: () => void
  onToggleHints: () => void
  showHints: boolean
}

export default function TopNav({
  projectTitle,
  projectNumber,
  totalProjects,
  currentStep,
  totalSteps,
  completedSteps,
  onResetData,
  onToggleHints,
  showHints
}: TopNavProps) {
  return (
    <nav className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between border-b border-slate-700">
      {/* 左侧：Logo与返回 */}
      <div className="flex items-center space-x-4">
        <Link 
          to="/" 
          className="flex items-center space-x-2 text-slate-300 hover:text-white transition-colors"
        >
          <Database className="h-5 w-5 text-blue-400" />
          <span className="font-bold text-lg">Pandas Lab</span>
        </Link>
        
        <div className="h-6 w-px bg-slate-600"></div>
        
        <Link 
          to="/" 
          className="flex items-center space-x-1 text-slate-400 hover:text-slate-200 transition-colors text-sm"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>项目列表</span>
        </Link>
      </div>

      {/* 中间：项目信息 */}
      <div className="flex items-center space-x-4">
        <div className="text-center">
          <h1 className="text-sm font-medium text-white">
            项目{projectNumber}：{projectTitle}
          </h1>
          <div className="flex items-center justify-center space-x-2 mt-1">
            <span className="text-xs text-slate-400">
              步骤 {currentStep + 1} / {totalSteps}
            </span>
            <div
              className="w-24 bg-slate-700 rounded-full h-1.5"
              role="progressbar"
              aria-valuenow={totalSteps > 0 ? Math.round((completedSteps.length / totalSteps) * 100) : 0}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="项目完成进度"
            >
              <div
                className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
                style={{ width: `${totalSteps > 0 ? ((completedSteps.length / totalSteps) * 100) : 0}%` }}
              ></div>
            </div>
            <span className="text-xs text-slate-400">
              {completedSteps.length}/{totalSteps} 完成
            </span>
          </div>
        </div>
      </div>

      {/* 右侧：操作按钮 */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onToggleHints}
          aria-pressed={showHints}
          className={`flex items-center space-x-1 px-3 py-1.5 rounded text-sm transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${
            showHints
              ? 'border border-yellow-500 text-yellow-400 bg-yellow-500/10'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          <Lightbulb className="h-4 w-4" aria-hidden="true" />
          <span>查看提示</span>
        </button>

        <button
          onClick={onResetData}
          className="flex items-center space-x-1 px-3 py-1.5 bg-slate-700 text-slate-300 rounded text-sm hover:bg-slate-600 transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>重置数据</span>
        </button>
        
        <div className="text-xs text-slate-500">
          {projectNumber} / {totalProjects}
        </div>
      </div>
    </nav>
  )
}