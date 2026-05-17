export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tasks: string[];
  skills: string[];
  difficulty: string;
  estimated_time: string;
}

export interface ProjectData {
  data: any[];
  columns: string[];
  seed: number;
  preview: any[];
}

export interface EvaluationResult {
  success: boolean;
  score: number;
  message: string;
  details?: any;
}

export interface StepCriteria {
  id: number;
  description: string;
  check: string;
  required_vars: string[];
  score: number;
}

export interface TaskStep {
  id: number;
  title: string;
  description: string;
  hint: string;
  placeholder: string;
  validation: string[];
  solution?: string;
  explanation?: string;
  criteria?: StepCriteria[];
}

// Use 'any' for flexible project config to avoid type mismatches with data files
export interface ProjectConfig {
  [key: string]: any;
}
