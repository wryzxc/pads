import { useState } from 'react'
import { Terminal, CheckCircle, XCircle, AlertTriangle, BarChart3, Info } from 'lucide-react'
import { EvaluationResult } from '../types'

interface OutputPanelProps {
  output: string
  result: EvaluationResult | null
  error: string | null
  loading: boolean
}

type TabType = 'output' | 'evaluation' | 'error'

export default function OutputPanel({ output, result, error, loading }: OutputPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('output')

  const getTabs = (): { id: TabType; label: string; icon: any }[] => {
    const tabs = [
      { id: 'output' as TabType, label: '执行输出', icon: Terminal },
    ]

    if (result) {
      tabs.push({
        id: 'evaluation' as TabType,
        label: '评测结果',
        icon: BarChart3
      })
    }

    if (error) {
      tabs.push({
        id: 'error' as TabType,
        label: '错误信息',
        icon: AlertTriangle
      })
    }

    return tabs
  }

  const tabs = getTabs()

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400'
    if (score >= 60) return 'text-yellow-400'
    return 'text-red-400'
  }

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-500'
    if (score >= 60) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const getScoreRingColor = (score: number) => {
    if (score >= 80) return 'stroke-green-500'
    if (score >= 60) return 'stroke-yellow-500'
    return 'stroke-red-500'
  }

  const ScoreRing = ({ score }: { score: number }) => {
    const radius = 36
    const circumference = 2 * Math.PI * radius
    const offset = circumference - (score / 100) * circumference

    return (
      <div className="relative w-20 h-20 flex items-center justify-center">
        <svg className="transform -rotate-90 w-20 h-20">
          <circle
            cx="40"
            cy="40"
            r={radius}
            stroke="currentColor"
            strokeWidth="6"
            fill="transparent"
            className="text-slate-700"
          />
          <circle
            cx="40"
            cy="40"
            r={radius}
            stroke="currentColor"
            strokeWidth="6"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className={`${getScoreRingColor(score)} transition-all duration-1000`}
          />
        </svg>
        <span className={`absolute text-lg font-bold ${getScoreColor(score)}`}>
          {Math.round(score)}
        </span>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
      {/* 标签栏 */}
      <div className="flex items-center gap-1 border-b border-slate-700 bg-slate-750 px-1">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium transition-colors rounded-t ${
              activeTab === id
                ? 'bg-slate-800 text-blue-400 border-b-2 border-blue-500'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
            {(id === 'error' || (id === 'evaluation' && result && !result.success)) && (
              <span className={`ml-1.5 px-1.5 py-0.5 text-xs rounded-full ${
                id === 'error' ? 'bg-red-900 text-red-300' : 'bg-yellow-900 text-yellow-300'
              }`}>
                1
              </span>
            )}
          </button>
        ))}
      </div>

      {/* 内容区 */}
      <div className="flex-1 overflow-auto p-4">
        {loading && (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
            <span className="ml-2 text-sm text-slate-400">执行中...</span>
          </div>
        )}

        {!loading && activeTab === 'output' && (
          <div>
            {output ? (
              <pre className="text-sm text-slate-300 whitespace-pre-wrap font-mono">
                {output}
              </pre>
            ) : (
              <div className="text-center py-8 text-slate-500">
                <Terminal className="h-8 w-8 mx-auto mb-2" />
                <p className="text-sm">运行代码后，输出将显示在这里</p>
                <p className="text-xs mt-1">按 Ctrl+Enter 快速运行</p>
              </div>
            )}
          </div>
        )}

        {!loading && activeTab === 'evaluation' && result && (
          <div className="space-y-4">
            {/* 总体结果卡片 */}
            <div className={`flex items-center space-x-4 p-4 rounded-lg border ${
              result.success
                ? 'bg-green-900/20 border-green-700/50'
                : 'bg-yellow-900/20 border-yellow-700/50'
            }`}>
              <ScoreRing score={result.score} />
              <div className="flex-1">
                <h3 className={`font-semibold text-lg ${
                  result.success ? 'text-green-300' : 'text-yellow-300'
                }`}>
                  {result.success ? '评测通过！' : '部分通过'}
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  {result.score >= 80
                    ? '表现优秀，继续加油！'
                    : result.score >= 60
                    ? '基本达标，还有提升空间'
                    : '需要改进，请查看详细检查项'}
                </p>
              </div>
              <div className="text-right">
                <span className={`text-2xl font-bold ${getScoreColor(result.score)}`}>
                  {result.score}
                </span>
                <span className="text-slate-500 text-sm">/100</span>
              </div>
            </div>

            {/* 详细检查项 */}
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-slate-300 flex items-center space-x-2">
                <Info className="h-4 w-4" />
                <span>详细检查</span>
              </h4>
              {result.message.split(';').map((msg, index) => {
                const trimmed = msg.trim()
                if (!trimmed) return null
                const isPass = trimmed.includes('通过') || trimmed.includes('正确')
                const isFail = trimmed.includes('错误') || trimmed.includes('缺失') || trimmed.includes('失败') || trimmed.includes('未找到')
                return (
                  <div
                    key={index}
                    className={`flex items-start space-x-2 p-2.5 rounded-lg border ${
                      isPass
                        ? 'bg-green-900/10 border-green-800/30'
                        : isFail
                        ? 'bg-red-900/10 border-red-800/30'
                        : 'bg-yellow-900/10 border-yellow-800/30'
                    }`}
                  >
                    {isPass ? (
                      <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0 mt-0.5" />
                    ) : isFail ? (
                      <XCircle className="h-4 w-4 text-red-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <Info className="h-4 w-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                    )}
                    <span className={`text-sm ${
                      isPass ? 'text-green-300' : isFail ? 'text-red-300' : 'text-yellow-300'
                    }`}>
                      {trimmed}
                    </span>
                  </div>
                )
              })}
            </div>

            {/* 代码执行输出 */}
            {result.details && (result.details.stdout || result.details.stderr) && (
              <div className="space-y-2 pt-2 border-t border-slate-700">
                <h4 className="text-sm font-semibold text-slate-300">代码执行输出</h4>
                {result.details.stdout && (
                  <div className="p-3 bg-slate-900/50 rounded-lg">
                    <p className="text-xs text-slate-500 mb-1">标准输出</p>
                    <pre className="text-sm text-slate-300 whitespace-pre-wrap font-mono">
                      {result.details.stdout}
                    </pre>
                  </div>
                )}
                {result.details.stderr && (
                  <div className="p-3 bg-red-900/20 rounded-lg">
                    <p className="text-xs text-red-500 mb-1">标准错误</p>
                    <pre className="text-sm text-red-300 whitespace-pre-wrap font-mono">
                      {result.details.stderr}
                    </pre>
                  </div>
                )}
              </div>
            )}

            {/* 通过率进度条 */}
            <div className="pt-3 border-t border-slate-700">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-slate-400">检查项通过率</span>
                <span className="font-semibold text-white">
                  {result.message.split(';').filter(m => m.includes('通过') || m.includes('正确')).length} / {result.message.split(';').filter(m => m.trim()).length}
                </span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2.5 overflow-hidden">
                <div
                  className={`h-2.5 rounded-full transition-all duration-700 ${getScoreBg(result.score)}`}
                  style={{
                    width: `${result.score}%`
                  }}
                ></div>
              </div>
            </div>
          </div>
        )}

        {!loading && activeTab === 'error' && error && (
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-red-400">
              <AlertTriangle className="h-5 w-5" />
              <span className="font-semibold">代码执行错误</span>
            </div>
            <div className="p-3 bg-red-900/20 border border-red-700 rounded-lg">
              <pre className="text-sm text-red-300 whitespace-pre-wrap font-mono">
                {error}
              </pre>
            </div>
            <div className="p-3 bg-yellow-900/20 border border-yellow-700 rounded-lg">
              <h4 className="text-sm font-semibold text-yellow-300 mb-2">常见错误排查</h4>
              <ul className="text-xs text-yellow-400 space-y-1">
                <li>• 检查变量名是否正确（如 df_clean）</li>
                <li>• 确保导入了需要的库</li>
                <li>• 检查语法错误，如括号匹配</li>
                <li>• 确认数据类型转换正确</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
