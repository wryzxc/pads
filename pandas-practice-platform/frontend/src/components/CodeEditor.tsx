import { useRef, useCallback, useState } from 'react'
import Editor from '@monaco-editor/react'
import { Play, RotateCcw, Save, Keyboard, BookOpen, X } from 'lucide-react'

interface CodeEditorProps {
  code: string
  onChange: (code: string) => void
  onRun: () => void
  onSubmit: () => void
  onReset: () => void
  running: boolean
  canSubmit: boolean
  canRun: boolean
  currentStep: number
  fullSolution?: string
}

export default function CodeEditor({
  code,
  onChange,
  onRun,
  onSubmit,
  onReset,
  running,
  canSubmit,
  canRun,
  currentStep,
  fullSolution
}: CodeEditorProps) {
  const editorRef = useRef<any>(null)
  const [showSolutionModal, setShowSolutionModal] = useState(false)

  const handleEditorDidMount = useCallback((editor: any) => {
    editorRef.current = editor
    
    // 添加 Ctrl+Enter 快捷键运行代码
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      onRun()
    })
    
    // 添加 Ctrl+S 快捷键提交评测
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => {
      if (canSubmit) onSubmit()
    })
  }, [onRun, onSubmit, canSubmit])

  return (
    <div className="flex flex-col h-full bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
      {/* 工具栏 */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-slate-700 bg-slate-750">
        <div className="flex items-center space-x-3">
          <span className="text-sm font-medium text-white">
            代码编辑器
          </span>
          <span className="text-xs text-slate-500">
            步骤 {currentStep + 1}
          </span>
        </div>
        
        <div className="flex items-center space-x-2">
          {/* 快捷键提示 */}
          <div className="hidden sm:flex items-center space-x-1 text-xs text-slate-500 mr-3">
            <Keyboard className="h-3 w-3" />
            <span>Ctrl+Enter 运行</span>
            <span className="mx-1">|</span>
            <span>Ctrl+S 提交</span>
          </div>

          {/* 辅助操作组 */}
          <button
            onClick={onReset}
            className="flex items-center space-x-1 px-2 py-1.5 text-xs bg-slate-700 text-slate-300 rounded hover:bg-slate-600 transition-colors"
            title="重置代码"
          >
            <RotateCcw className="h-3 w-3" />
            <span>重置</span>
          </button>

          {fullSolution && (
            <button
              onClick={() => setShowSolutionModal(true)}
              className="flex items-center space-x-1 px-2 py-1.5 text-xs text-slate-400 hover:text-purple-400 hover:bg-slate-700 rounded transition-colors"
              title="查看完整答案"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>答案</span>
            </button>
          )}

          {/* 分隔线 */}
          <div className="h-5 w-px bg-slate-600 mx-1"></div>

          {/* 主要操作组：提交评测（次要）→ 运行（主要） */}
          <button
            onClick={onSubmit}
            disabled={!canSubmit || running}
            className="flex items-center space-x-1 px-3 py-1.5 text-xs border border-green-600 text-green-400 rounded hover:bg-green-600/10 disabled:opacity-50 disabled:border-slate-600 disabled:text-slate-500 transition-colors"
          >
            <Save className="h-3 w-3" />
            <span>提交评测</span>
          </button>

          <button
            onClick={onRun}
            disabled={running || !canRun}
            title={!canRun ? '请先生成数据' : ''}
            className="flex items-center space-x-1 px-3 py-1.5 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 transition-colors shadow-sm"
          >
            <Play className="h-3 w-3" />
            <span>{running ? '运行中...' : '运行'}</span>
          </button>
        </div>
      </div>

      {/* 完整答案弹窗 */}
      {showSolutionModal && fullSolution && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-lg w-full max-w-4xl max-h-[80vh] flex flex-col">
            {/* 弹窗头部 */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700">
              <div className="flex items-center space-x-2">
                <BookOpen className="h-4 w-4 text-purple-400" />
                <span className="font-semibold text-white">项目完整代码答案</span>
              </div>
              <button
                onClick={() => setShowSolutionModal(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            
            {/* 弹窗内容 */}
            <div className="flex-1 overflow-auto p-4">
              <div className="bg-slate-900 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-slate-400">参考实现</span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(fullSolution)
                    }}
                    className="text-xs text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    复制代码
                  </button>
                </div>
                <pre className="text-sm text-emerald-300 font-mono whitespace-pre-wrap overflow-x-auto">
                  {fullSolution}
                </pre>
              </div>
              
              <div className="mt-4 p-3 bg-yellow-900/20 border border-yellow-700/50 rounded">
                <p className="text-xs text-yellow-300">
                  提示：建议先独立完成代码，遇到困难时再参考此答案。直接复制答案不利于学习效果。
                </p>
              </div>
            </div>
            
            {/* 弹窗底部 */}
            <div className="flex items-center justify-end px-4 py-3 border-t border-slate-700 space-x-2">
              <button
                onClick={() => {
                  onChange(fullSolution)
                  setShowSolutionModal(false)
                }}
                className="px-4 py-2 text-xs bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors"
              >
                应用到编辑器
              </button>
              <button
                onClick={() => setShowSolutionModal(false)}
                className="px-4 py-2 text-xs bg-slate-700 text-slate-300 rounded hover:bg-slate-600 transition-colors"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 编辑器 */}
      <div className="flex-1">
        <Editor
          height="100%"
          defaultLanguage="python"
          value={code}
          onChange={(value) => onChange(value || '')}
          onMount={handleEditorDidMount}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            roundedSelection: false,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 4,
            insertSpaces: true,
            wordWrap: 'on',
            folding: true,
            lineHeight: 22,
            padding: { top: 16, bottom: 16 },
            suggest: {
              showKeywords: true,
              showSnippets: true,
            },
          }}
        />
      </div>
    </div>
  )
}

// 声明 monaco 全局变量
declare const monaco: any