import { useState, useEffect } from 'react'
import axios from 'axios'
import { Project, ProjectData, EvaluationResult } from '../types'

const API_BASE = '/api'

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    axios.get(`${API_BASE}/projects`)
      .then(response => {
        setProjects(response.data.projects)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return { projects, loading, error }
}

export function useProject(projectId: string) {
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!projectId) return
    
    axios.get(`${API_BASE}/projects/${projectId}`)
      .then(response => {
        setProject(response.data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [projectId])

  return { project, loading, error }
}

export function useProjectData(projectId: string, seed?: number) {
  const [data, setData] = useState<ProjectData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const generateData = async (newSeed?: number) => {
    setLoading(true)
    try {
      const params = newSeed ? { seed: newSeed } : seed ? { seed } : {}
      const response = await axios.post(`${API_BASE}/projects/${projectId}/data`, null, { params })
      setData(response.data)
      setError(null)
    } catch (err: any) {
      setError(err.response?.data?.detail || err.message)
    } finally {
      setLoading(false)
    }
  }

  return { data, loading, error, generateData }
}

export async function evaluateCode(projectId: string, code: string, seed?: number, stepId?: number): Promise<EvaluationResult> {
  const payload: any = {
    project_id: projectId,
    code,
    seed
  }
  if (stepId !== undefined) {
    payload.step_id = stepId
  }
  const response = await axios.post(`${API_BASE}/evaluate`, payload)
  return response.data
}

export async function runCode(code: string, data: any[], columns: string[], projectId?: string): Promise<{ output: string; error: string | null }> {
  try {
    const response = await axios.post(`${API_BASE}/run`, {
      code,
      data,
      columns,
      project_id: projectId
    })
    return {
      output: response.data.output || '',
      error: response.data.error || null
    }
  } catch (err: any) {
    return {
      output: '',
      error: err.response?.data?.detail || err.message
    }
  }
}