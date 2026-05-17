import { Link } from 'react-router-dom'
import { useProjects } from '../hooks/useApi'
import { Clock, BarChart3, Code2, ChevronRight } from 'lucide-react'

const difficultyColors: Record<string, string> = {
  '入门': 'bg-green-900/50 text-green-300',
  '中级': 'bg-yellow-900/50 text-yellow-300',
  '高级': 'bg-orange-900/50 text-orange-300',
  '专家': 'bg-red-900/50 text-red-300',
}

const categoryColors: Record<string, string> = {
  '基础': 'bg-blue-900/50 text-blue-300',
  '进阶': 'bg-purple-900/50 text-purple-300',
  '高级': 'bg-pink-900/50 text-pink-300',
  '实战': 'bg-indigo-900/50 text-indigo-300',
}

export default function HomePage() {
  const { projects, loading, error } = useProjects()

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-400">加载失败: {error}</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl text-white">
        <h1 className="text-4xl font-bold mb-4">Pandas 实战练习平台</h1>
        <p className="text-xl text-blue-100 max-w-2xl mx-auto">
          从数据清洗到机器学习特征工程，10 个实战项目带你掌握 Pandas 核心技能
        </p>
        <div className="mt-8 flex justify-center space-x-6">
          <div className="flex items-center space-x-2">
            <Code2 className="h-5 w-5" />
            <span>10 个实战项目</span>
          </div>
          <div className="flex items-center space-x-2">
            <BarChart3 className="h-5 w-5" />
            <span>动态数据集</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="h-5 w-5" />
            <span>自动评测</span>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-6">项目列表</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Link
              key={project.id}
              to={`/project/${project.id}`}
              className="bg-slate-800 rounded-xl shadow-sm border border-slate-700 p-6 hover:shadow-lg hover:border-slate-600 transition-all duration-200 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-900/50 text-blue-400 font-bold">
                    {index + 1}
                  </span>
                  <div>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${categoryColors[project.category] || 'bg-slate-700 text-slate-300'}`}>
                      {project.category}
                    </span>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-slate-500 group-hover:text-blue-400 transition-colors" />
              </div>

              <h3 className="text-lg font-semibold text-white mb-2">
                {project.title}
              </h3>

              <p className="text-sm text-slate-400 mb-4 line-clamp-2">
                {project.description}
              </p>

              <div className="flex items-center justify-between">
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${difficultyColors[project.difficulty] || 'bg-slate-700 text-slate-300'}`}>
                  {project.difficulty}
                </span>
                <span className="text-sm text-slate-500 flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {project.estimated_time}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.skills.slice(0, 3).map((skill) => (
                  <span key={skill} className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}