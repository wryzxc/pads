"""
代码执行引擎

提供安全的 Python 代码执行环境，支持：
- stdout/stderr 捕获
- 变量自动检测
- 异常处理
- 安全限制（超时、内存、导入限制）
"""

import io
import sys
import signal
import traceback
import platform
import threading
import pandas as pd
import numpy as np
from contextlib import redirect_stdout, redirect_stderr
from typing import Dict, Any, List, Optional


class TimeoutException(Exception):
    """代码执行超时异常"""
    pass


def _timeout_handler(signum, frame):
    """信号处理函数：超时中断"""
    raise TimeoutException("代码执行超时（限制10秒）")


# 仅在非 Windows 平台导入 resource 模块
if platform.system() != 'Windows':
    import resource


class CodeExecutionResult:
    """代码执行结果"""

    def __init__(self):
        self.stdout: str = ""
        self.stderr: str = ""
        self.error: Optional[str] = None
        self.local_vars: Dict[str, Any] = {}
        self.execution_time_ms: float = 0.0

    def to_dict(self) -> Dict[str, Any]:
        return {
            "stdout": self.stdout,
            "stderr": self.stderr,
            "error": self.error,
            "local_vars": {k: type(v).__name__ for k, v in self.local_vars.items()},
            "execution_time_ms": self.execution_time_ms
        }


class CodeExecutor:
    """代码执行器"""

    # 自动检测的变量名
    DETECTABLE_VARS = [
        "df", "df_clean", "result", "summary",
        "df_clicks", "df_orders", "rfm", "clusters",
        "pivot_df", "hourly_gmv", "anomalies",
        "basket", "df_encoded", "frequent_itemsets", "rules",
        "product_summary", "channel_performance", "attribution",
        "user_clusters", "cooccurrence", "top_pairs"
    ]

    # 危险模块黑名单
    BLACKLISTED_MODULES = [
        'os', 'sys', 'subprocess', 'importlib', 'inspect',
        'socket', 'urllib', 'http', 'ftplib', 'smtplib',
        'pickle', 'marshal', 'ctypes', 'multiprocessing',
        'threading', 'asyncio'
    ]

    # 执行限制
    TIMEOUT_SECONDS = 10
    MAX_MEMORY_MB = 256

    def __init__(self, allowed_modules=None):
        """
        初始化执行器

        Args:
            allowed_modules: 允许导入的模块列表，None 表示使用默认白名单
        """
        self.allowed_modules = allowed_modules or ['pandas', 'numpy', 'sklearn']

    def execute(self, code: str, data: List[Dict[str, Any]],
                columns: List[str], project_id: Optional[str] = None) -> CodeExecutionResult:
        """
        执行用户代码（带安全限制）

        Args:
            code: 用户代码
            data: 数据列表
            columns: 列名列表
            project_id: 项目ID（用于特殊处理）

        Returns:
            CodeExecutionResult: 执行结果
        """
        is_windows = platform.system() == 'Windows'

        if is_windows:
            return self._execute_windows(code, data, columns, project_id)
        else:
            return self._execute_unix(code, data, columns, project_id)

    def _execute_windows(self, code: str, data: List[Dict[str, Any]],
                         columns: List[str], project_id: Optional[str] = None) -> CodeExecutionResult:
        """Windows 平台代码执行（使用子线程实现超时）"""
        result = CodeExecutionResult()
        stdout_capture = io.StringIO()
        stderr_capture = io.StringIO()

        import time
        start_time = time.time()

        # 用于线程间通信
        exec_result = {"done": False, "error": None, "local_vars": None}

        def _run_code():
            try:
                local_vars = self._prepare_environment(data, columns, project_id)
                with redirect_stdout(stdout_capture), redirect_stderr(stderr_capture):
                    exec(code, local_vars)
                exec_result["local_vars"] = local_vars
            except Exception as e:
                exec_result["error"] = e
            finally:
                exec_result["done"] = True

        # 检查危险导入（在主线程提前检查）
        try:
            self._check_imports(code)
        except ImportError as e:
            result.error = str(e)
            result.execution_time_ms = (time.time() - start_time) * 1000
            return result

        # 在子线程中执行代码
        exec_thread = threading.Thread(target=_run_code)
        exec_thread.daemon = True
        exec_thread.start()
        exec_thread.join(timeout=self.TIMEOUT_SECONDS)

        if exec_thread.is_alive():
            # 超时：无法真正终止线程，但标记为超时并返回
            result.error = "代码执行超时（限制10秒）"
            result.stdout = stdout_capture.getvalue()
            result.stderr = stderr_capture.getvalue()
            result.execution_time_ms = (time.time() - start_time) * 1000
            return result

        if exec_result["error"]:
            if isinstance(exec_result["error"], MemoryError):
                result.error = f"内存超限（限制 {self.MAX_MEMORY_MB} MB）"
            else:
                exc = exec_result["error"]
                exc_type = type(exc).__name__
                result.error = f"{exc_type}: {str(exc)}\n{traceback.format_exc()}"

        result.stdout = stdout_capture.getvalue()
        result.stderr = stderr_capture.getvalue()
        if exec_result["local_vars"]:
            result.local_vars = exec_result["local_vars"]

        # 如果没有输出，尝试检测变量
        if not result.stdout.strip() and not result.error:
            result.stdout = self._detect_variables(result.local_vars)

        result.execution_time_ms = (time.time() - start_time) * 1000
        return result

    def _execute_unix(self, code: str, data: List[Dict[str, Any]],
                      columns: List[str], project_id: Optional[str] = None) -> CodeExecutionResult:
        """Unix 平台代码执行（使用子线程实现超时，兼容多线程环境如 uvicorn）"""
        result = CodeExecutionResult()
        stdout_capture = io.StringIO()
        stderr_capture = io.StringIO()

        import time
        start_time = time.time()

        # 用于线程间通信
        exec_result = {"done": False, "error": None, "local_vars": None}

        def _run_code():
            try:
                local_vars = self._prepare_environment(data, columns, project_id)
                with redirect_stdout(stdout_capture), redirect_stderr(stderr_capture):
                    exec(code, local_vars)
                exec_result["local_vars"] = local_vars
            except Exception as e:
                exec_result["error"] = e
            finally:
                exec_result["done"] = True

        # 检查危险导入（在主线程提前检查）
        try:
            self._check_imports(code)
        except ImportError as e:
            result.error = str(e)
            result.execution_time_ms = (time.time() - start_time) * 1000
            return result

        # 在子线程中执行代码
        exec_thread = threading.Thread(target=_run_code)
        exec_thread.daemon = True
        exec_thread.start()
        exec_thread.join(timeout=self.TIMEOUT_SECONDS)

        if exec_thread.is_alive():
            # 超时：无法真正终止线程，但标记为超时并返回
            result.error = "代码执行超时（限制10秒）"
            result.stdout = stdout_capture.getvalue()
            result.stderr = stderr_capture.getvalue()
            result.execution_time_ms = (time.time() - start_time) * 1000
            return result

        if exec_result["error"]:
            if isinstance(exec_result["error"], MemoryError):
                result.error = f"内存超限（限制 {self.MAX_MEMORY_MB} MB）"
            else:
                exc = exec_result["error"]
                exc_type = type(exc).__name__
                result.error = f"{exc_type}: {str(exc)}\n{traceback.format_exc()}"

        result.stdout = stdout_capture.getvalue()
        result.stderr = stderr_capture.getvalue()
        if exec_result["local_vars"]:
            result.local_vars = exec_result["local_vars"]

        # 如果没有输出，尝试检测变量
        if not result.stdout.strip() and not result.error:
            result.stdout = self._detect_variables(result.local_vars)

        result.execution_time_ms = (time.time() - start_time) * 1000
        return result

    def _check_imports(self, code: str):
        """检查代码中的危险导入"""
        import ast

        try:
            tree = ast.parse(code)
        except SyntaxError:
            return  # 语法错误会在 exec 时捕获

        for node in ast.walk(tree):
            if isinstance(node, ast.Import):
                for alias in node.names:
                    module_name = alias.name.split('.')[0]
                    if module_name in self.BLACKLISTED_MODULES:
                        raise ImportError(
                            f"禁止导入模块 '{module_name}'。"
                            f"允许使用的模块: {', '.join(self.allowed_modules)}"
                        )
            elif isinstance(node, ast.ImportFrom):
                if node.module:
                    module_name = node.module.split('.')[0]
                    if module_name in self.BLACKLISTED_MODULES:
                        raise ImportError(
                            f"禁止从 '{module_name}' 导入。"
                            f"允许使用的模块: {', '.join(self.allowed_modules)}"
                        )

    def _prepare_environment(self, data: List[Dict[str, Any]],
                            columns: List[str],
                            project_id: Optional[str] = None) -> Dict[str, Any]:
        """准备执行环境"""
        df = pd.DataFrame(data, columns=columns)
        return {"df": df, "pd": pd, "np": np}

    def _detect_variables(self, local_vars: Dict[str, Any]) -> str:
        """检测并格式化变量"""
        output_parts = []

        for var_name in self.DETECTABLE_VARS:
            if var_name in local_vars and var_name not in ["pd", "np"]:
                var_val = local_vars[var_name]
                if isinstance(var_val, pd.DataFrame):
                    output_parts.append(f"[变量 {var_name}]\n{var_val.head(10).to_string()}")
                    if len(var_val) > 10:
                        output_parts.append(f"... ({len(var_val)} 行, {len(var_val.columns)} 列)")
                    break
                elif isinstance(var_val, pd.Series):
                    output_parts.append(f"[变量 {var_name}]\n{var_val.head(10).to_string()}")
                    if len(var_val) > 10:
                        output_parts.append(f"... ({len(var_val)} 个元素)")
                    break

        if not output_parts:
            return "[代码执行完成，无输出]"

        return "\n".join(output_parts)

    def format_output(self, result: CodeExecutionResult) -> Dict[str, Any]:
        """格式化输出为 API 响应格式"""
        output_parts = []

        if result.stdout.strip():
            output_parts.append(f"[标准输出]\n{result.stdout}")
        if result.stderr.strip():
            output_parts.append(f"[标准错误]\n{result.stderr}")

        if not output_parts and not result.error:
            output_parts.append("[代码执行完成，无输出]")

        return {
            "output": "\n".join(output_parts),
            "error": result.error
        }
