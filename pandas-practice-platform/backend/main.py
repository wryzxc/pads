from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, Dict, Any, List
import json
import io
import sys
import traceback
import pandas as pd
import numpy as np
from contextlib import redirect_stdout, redirect_stderr

from data_generator.generator import DataGenerator
from evaluator.evaluator import Evaluator
from projects.project_configs import PROJECTS
from code_executor import CodeExecutor

app = FastAPI(title="Pandas Practice Platform", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

generator = DataGenerator()
evaluator = Evaluator()
code_executor = CodeExecutor()

class CodeSubmission(BaseModel):
    project_id: str
    code: str
    seed: Optional[int] = None
    step_id: Optional[int] = None

class RunCodeRequest(BaseModel):
    code: str
    data: List[Dict[str, Any]]
    columns: List[str]
    project_id: Optional[str] = None

class EvaluationResult(BaseModel):
    success: bool
    score: float
    message: str
    details: Optional[Dict[str, Any]] = None

@app.get("/api/projects")
def get_projects():
    return {"projects": PROJECTS}

@app.get("/api/projects/{project_id}")
def get_project(project_id: str):
    project = next((p for p in PROJECTS if p["id"] == project_id), None)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project

@app.post("/api/projects/{project_id}/data")
def generate_data(project_id: str, seed: Optional[int] = None):
    try:
        data = generator.generate(project_id, seed)
        return {
            "data": data["data"],
            "columns": data["columns"],
            "seed": data["seed"],
            "preview": data["preview"]
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/evaluate", response_model=EvaluationResult)
def evaluate_submission(submission: CodeSubmission):
    try:
        result = evaluator.evaluate(
            submission.project_id,
            submission.code,
            submission.seed,
            submission.step_id
        )
        return EvaluationResult(**result)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/run")
def run_code(request: RunCodeRequest):
    result = code_executor.execute(
        code=request.code,
        data=request.data,
        columns=request.columns,
        project_id=request.project_id
    )
    return code_executor.format_output(result)

@app.get("/api/health")
def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)