import { useState, useCallback, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useProject, useProjectData, evaluateCode, runCode } from '../hooks/useApi'
import { EvaluationResult } from '../types'

import { projectConfigs } from '../data/projectConfigs'
import { projectFullSolutions } from '../data/projectSolutions'
import { projectSteps } from '../data/projectSteps'

import TopNav from '../components/TopNav'
import LearningObjectives from '../components/LearningObjectives'
import KnowledgeTags from '../components/KnowledgeTags'
import BackgroundStory from '../components/BackgroundStory'
import TaskSteps from '../components/TaskSteps'
import DataPreviewTable from '../components/DataPreviewTable'
import CodeEditor from '../components/CodeEditor'
import OutputPanel from '../components/OutputPanel'

export default function ProjectPage() {
  const { projectId } = useParams<{ projectId: string }>()
  const { project, loading: projectLoading } = useProject(projectId || '')
  const { data, loading: dataLoading, generateData } = useProjectData(projectId || '')
  
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])
  const [completedObjectives, setCompletedObjectives] = useState<string[]>([])
  const [code, setCode] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [running, setRunning] = useState(false)
  const [result, setResult] = useState<EvaluationResult | null>(null)
  const [evaluating, setEvaluating] = useState(false)
  const [showHints, setShowHints] = useState(false)
  
  // 折叠状态管理
  const [expandedSections, setExpandedSections] = useState({
    objectives: true,
    tags: true,
    story: true,
    steps: true,
    data: true
  })

  const steps = projectId ? (projectSteps[projectId] || []) : []
  const config = projectId ? (projectConfigs[projectId] || null) : null

  // 页面加载时自动触发数据生成
  useEffect(() => {
    if (projectId && !data && !dataLoading) {
      generateData()
    }
  }, [projectId, data, dataLoading, generateData])

  // 初始化代码
  useEffect(() => {
    if (steps.length > 0 && currentStep < steps.length) {
      setCode(steps[currentStep].placeholder)
    }
  }, [currentStep, steps])

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const handleStepChange = useCallback((step: number) => {
    setCurrentStep(step)
    setResult(null)
    setError(null)
    setOutput('')
  }, [])

  const handleGenerateData = useCallback(() => {
    generateData()
    setResult(null)
    setError(null)
    setOutput('')
  }, [generateData])

  const handleRunCode = useCallback(async () => {
    if (!data || !projectId) {
      setError('请先生成数据后再运行代码')
      return
    }
    
    setRunning(true)
    setError(null)
    setOutput('')
    
    try {
      const result = await runCode(code, data.data, data.columns, projectId)
      
      if (result.error) {
        setError(result.error)
      }
      
      setOutput(result.output)
    } catch (err: any) {
      setError(err.message || '网络错误，请检查后端服务是否运行')
    } finally {
      setRunning(false)
    }
  }, [data, code, projectId])

  const handleSubmit = useCallback(async () => {
    if (!projectId || !data) return
    
    setEvaluating(true)
    setResult(null)
    setError(null)
    
    try {
      // 获取当前步骤ID（1-based）
      const stepId = steps[currentStep]?.id
      const evaluation = await evaluateCode(projectId, code, data.seed, stepId)
      setResult(evaluation)
      
      if (evaluation.success) {
        setCompletedSteps(prev => 
          prev.includes(steps[currentStep]?.id) 
            ? prev 
            : [...prev, steps[currentStep].id]
        )
        
        // 自动完成对应的学习目标
        if (config?.objectives[currentStep]) {
          setCompletedObjectives(prev =>
            prev.includes(config.objectives[currentStep].id)
              ? prev
              : [...prev, config.objectives[currentStep].id]
          )
        }
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setEvaluating(false)
    }
  }, [projectId, code, data, currentStep, steps, config])

  const handleResetCode = useCallback(() => {
    if (steps.length > 0 && currentStep < steps.length) {
      setCode(steps[currentStep].placeholder)
    }
    setResult(null)
    setError(null)
    setOutput('')
  }, [currentStep, steps])

  if (projectLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (!project || !config) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-900">
        <div className="text-center">
          <p className="text-red-400 text-lg">项目未找到</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col bg-slate-900">
      {/* 顶部导航 */}
      <TopNav
        projectTitle={project.title}
        projectNumber={parseInt(projectId?.split('_')[1] || '1')}
        totalProjects={10}
        currentStep={currentStep}
        totalSteps={steps.length}
        completedSteps={completedSteps}
        onResetData={handleGenerateData}
        onToggleHints={() => setShowHints(!showHints)}
        showHints={showHints}
      />

      {/* 主体内容 - 左右分栏，小屏幕上下堆叠 */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* 左侧：信息与任务面板 (40%) */}
        <div className="w-full lg:w-2/5 lg:min-w-[400px] lg:max-w-[500px] overflow-y-auto p-4 space-y-4">
          {/* 学习目标 */}
          <LearningObjectives
            objectives={config.objectives}
            completedObjectives={completedObjectives}
            isExpanded={expandedSections.objectives}
            onToggle={() => toggleSection('objectives')}
            projectTitle={project.title}
            difficulty={config.difficulty}
            estimatedTime={config.estimatedTime}
            prerequisites={config.prerequisites}
          />

          {/* 核心知识点 - 使用新的树形结构 */}
          <KnowledgeTags
            knowledgePoints={config.knowledgePoints}
            isExpanded={expandedSections.tags}
            onToggle={() => toggleSection('tags')}
          />

          {/* 背景描述 */}
          <BackgroundStory
            story={config.story}
            task={config.task}
            dataDictionary={config.dataDictionary}
            isExpanded={expandedSections.story}
            onToggle={() => toggleSection('story')}
            businessContext={config.businessContext}
            stakeholders={config.stakeholders}
            keyChallenges={config.keyChallenges}
            successCriteria={config.successCriteria}
          />

          {/* 分步任务 */}
          <TaskSteps
            steps={steps}
            currentStep={currentStep}
            completedSteps={completedSteps}
            onStepChange={handleStepChange}
            isExpanded={expandedSections.steps}
            onToggle={() => toggleSection('steps')}
            learningPath={config.learningPath}
            estimatedTimePerStep={config.estimatedTimePerStep}
            commonPitfalls={config.commonPitfalls}
          />

          {/* 数据预览 */}
          <DataPreviewTable
            data={data}
            loading={dataLoading}
            onGenerate={handleGenerateData}
            isExpanded={expandedSections.data}
            onToggle={() => toggleSection('data')}
          />
        </div>

        {/* 右侧：代码与结果面板 (60%) */}
        <div className="flex-1 flex flex-col p-4 space-y-4 overflow-hidden min-h-[400px]">
          {/* 代码编辑器 */}
          <div className="flex-1 min-h-0">
            <CodeEditor
              code={code}
              onChange={setCode}
              onRun={handleRunCode}
              onSubmit={handleSubmit}
              onReset={handleResetCode}
              running={running || evaluating}
              canSubmit={!!data}
              canRun={!!data}
              currentStep={currentStep}
              fullSolution={projectId ? projectFullSolutions[projectId] : undefined}
            />
          </div>

          {/* 输出与评测 */}
          <div className="h-1/3 min-h-[200px]">
            <OutputPanel
              output={output}
              result={result}
              error={error}
              loading={running || evaluating}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
