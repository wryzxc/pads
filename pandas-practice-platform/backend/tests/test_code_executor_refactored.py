"""
重构后的代码执行引擎测试

验证 CodeExecutor 类的功能
"""

import pytest
import pandas as pd
import numpy as np

from code_executor import CodeExecutor, CodeExecutionResult


class TestCodeExecutorRefactored:
    """测试重构后的 CodeExecutor"""

    @pytest.fixture
    def executor(self):
        return CodeExecutor()

    @pytest.fixture
    def sample_data(self):
        return [{"a": 1, "b": 2}, {"a": 3, "b": 4}]

    @pytest.fixture
    def sample_columns(self):
        return ["a", "b"]

    # ========== Tracer Bullet: 基础代码执行 ==========

    def test_basic_code_execution(self, executor, sample_data, sample_columns):
        """测试基础代码执行：print(1) 应该返回输出 1"""
        result = executor.execute("print(1)", sample_data, sample_columns)

        assert result.error is None, f"执行不应出错: {result.error}"
        assert "1" in result.stdout, f"输出应包含 '1', 实际输出: {result.stdout}"

    def test_dataframe_access(self, executor, sample_data, sample_columns):
        """测试可以访问传入的 df 变量"""
        result = executor.execute("print(df.shape)", sample_data, sample_columns)

        assert result.error is None
        assert "(2, 2)" in result.stdout, f"应输出 DataFrame 形状, 实际: {result.stdout}"

    # ========== stdout/stderr 捕获 ==========

    def test_stdout_capture(self, executor, sample_data, sample_columns):
        """测试标准输出被正确捕获"""
        code = """
print("Hello")
print("World")
"""
        result = executor.execute(code, sample_data, sample_columns)

        assert "Hello" in result.stdout
        assert "World" in result.stdout
        assert result.stderr == ""

    def test_stderr_capture(self, executor, sample_data, sample_columns):
        """测试标准错误被正确捕获"""
        # 使用 __import__ 获取 sys 或直接引发异常来产生 stderr
        code = """
import traceback
try:
    raise ValueError("Test error")
except:
    traceback.print_exc()
"""
        result = executor.execute(code, sample_data, sample_columns)

        assert "Test error" in result.stderr or "ValueError" in result.stdout

    # ========== 异常处理 ==========

    def test_syntax_error_handling(self, executor, sample_data, sample_columns):
        """测试语法错误被正确捕获"""
        result = executor.execute("print(1", sample_data, sample_columns)

        assert result.error is not None
        assert "SyntaxError" in result.error

    def test_runtime_error_handling(self, executor, sample_data, sample_columns):
        """测试运行时错误被正确捕获"""
        result = executor.execute("print(undefined_variable)", sample_data, sample_columns)

        assert result.error is not None
        assert "NameError" in result.error

    def test_pandas_error_handling(self, executor, sample_data, sample_columns):
        """测试 pandas 操作错误被正确捕获"""
        result = executor.execute("df['nonexistent_column']", sample_data, sample_columns)

        assert result.error is not None
        assert "KeyError" in result.error

    # ========== DataFrame 输出检测 ==========

    def test_dataframe_variable_detection(self, executor, sample_data, sample_columns):
        """测试自动检测 DataFrame 变量"""
        result = executor.execute("df_clean = df.copy()", sample_data, sample_columns)

        assert result.error is None
        assert "df_clean" in result.local_vars
        assert isinstance(result.local_vars["df_clean"], pd.DataFrame)

    def test_multiple_variable_detection(self, executor, sample_data, sample_columns):
        """测试检测多个变量"""
        code = """
result = df.sum()
summary = df.describe()
"""
        result = executor.execute(code, sample_data, sample_columns)

        assert "result" in result.local_vars
        assert "summary" in result.local_vars

    # ========== 格式化输出 ==========

    def test_format_output_with_stdout(self, executor, sample_data, sample_columns):
        """测试格式化输出 - 有 stdout"""
        result = executor.execute("print('test')", sample_data, sample_columns)
        formatted = executor.format_output(result)

        assert "test" in formatted["output"]
        assert formatted["error"] is None

    def test_format_output_with_error(self, executor, sample_data, sample_columns):
        """测试格式化输出 - 有错误"""
        result = executor.execute("raise ValueError('test error')", sample_data, sample_columns)
        formatted = executor.format_output(result)

        assert formatted["error"] is not None
        assert "test error" in formatted["error"]

    def test_format_output_empty(self, executor, sample_data, sample_columns):
        """测试格式化输出 - 无输出"""
        result = executor.execute("x = 1", sample_data, sample_columns)
        formatted = executor.format_output(result)

        assert "无输出" in formatted["output"] or "变量" in formatted["output"]

    # ========== 复杂场景 ==========

    def test_pandas_operations(self, executor, sample_data, sample_columns):
        """测试复杂 pandas 操作"""
        code = """
df_clean = df.copy()
df_clean['c'] = df_clean['a'] + df_clean['b']
print(df_clean['c'].sum())
"""
        result = executor.execute(code, sample_data, sample_columns)

        assert result.error is None
        assert "10" in result.stdout  # 1+2 + 3+4 = 10

    def test_numpy_operations(self, executor, sample_data, sample_columns):
        """测试 numpy 操作"""
        code = """
arr = np.array([1, 2, 3, 4, 5])
print(np.mean(arr))
"""
        result = executor.execute(code, sample_data, sample_columns)

        assert result.error is None
        assert "3.0" in result.stdout

    def test_project_7_special_handling(self, executor):
        """测试 project_7 特殊处理"""
        data = [{"user_id": 1, "channel": "search", "amount": 100}]
        result = executor.execute("print(df_clicks.shape)", data, ["user_id", "channel", "amount"], project_id="project_7")

        assert result.error is None
        assert "df_clicks" in result.local_vars
        assert "df_orders" in result.local_vars


class TestCodeExecutorSecurity:
    """安全功能测试"""

    @pytest.fixture
    def executor(self):
        return CodeExecutor()

    @pytest.fixture
    def sample_data(self):
        return [{"a": 1, "b": 2}]

    @pytest.fixture
    def sample_columns(self):
        return ["a", "b"]

    def test_import_restrictions(self, executor, sample_data, sample_columns):
        """测试危险导入被阻止"""
        result = executor.execute("import os", sample_data, sample_columns)

        assert result.error is not None
        assert "禁止导入" in result.error
        assert "os" in result.error

    def test_import_from_restrictions(self, executor, sample_data, sample_columns):
        """测试 from 导入被阻止"""
        result = executor.execute("from os import path", sample_data, sample_columns)

        assert result.error is not None
        assert "禁止" in result.error

    def test_timeout(self, executor, sample_data, sample_columns):
        """测试超时机制"""
        import platform

        if platform.system() == 'Windows':
            # Windows 上使用子线程超时机制，测试长时间 sleep
            code = "import time\ntime.sleep(15)"
        else:
            code = "while True:\n    pass"

        result = executor.execute(code, sample_data, sample_columns)

        assert result.error is not None
        assert "超时" in result.error

    def test_allowed_imports(self, executor, sample_data, sample_columns):
        """测试允许的导入可以通过"""
        result = executor.execute("import pandas as pd2", sample_data, sample_columns)

        # pandas 是允许的，但可能不需要实际测试（环境已有 pd）
        # 这个测试主要是验证白名单逻辑
        assert "禁止导入" not in (result.error or "")


class TestCodeExecutorEdgeCases:
    """边界情况测试"""

    @pytest.fixture
    def executor(self):
        return CodeExecutor()

    @pytest.fixture
    def sample_data(self):
        return [{"a": 1, "b": 2}]

    @pytest.fixture
    def sample_columns(self):
        return ["a", "b"]

    def test_empty_code(self, executor, sample_data, sample_columns):
        """测试空代码 - 会触发变量检测显示 df"""
        result = executor.execute("", sample_data, sample_columns)

        assert result.error is None
        # 空代码会触发变量检测，显示 df 的内容
        assert "变量 df" in result.stdout or result.stdout == ""

    def test_only_comments(self, executor, sample_data, sample_columns):
        """测试只有注释的代码 - 会触发变量检测显示 df"""
        result = executor.execute("# 这是一个注释", sample_data, sample_columns)

        assert result.error is None
        # 注释代码会触发变量检测，显示 df 的内容
        assert "变量 df" in result.stdout or result.stdout == ""

    def test_large_output(self, executor, sample_data, sample_columns):
        """测试大量输出"""
        code = """
for i in range(1000):
    print(i)
"""
        result = executor.execute(code, sample_data, sample_columns)

        assert result.error is None
        assert "999" in result.stdout

    def test_unicode_output(self, executor, sample_data, sample_columns):
        """测试 Unicode 输出"""
        result = executor.execute("print('你好，世界！')", sample_data, sample_columns)

        assert result.error is None
        assert "你好，世界！" in result.stdout

    def test_multiline_output(self, executor, sample_data, sample_columns):
        """测试多行输出"""
        code = """
print("Line 1")
print("Line 2")
print("Line 3")
"""
        result = executor.execute(code, sample_data, sample_columns)

        assert result.error is None
        lines = result.stdout.strip().split("\n")
        assert len(lines) == 3

    def test_result_to_dict(self, executor, sample_data, sample_columns):
        """测试结果转为字典"""
        result = executor.execute("print('test')", sample_data, sample_columns)
        d = result.to_dict()

        assert "stdout" in d
        assert "stderr" in d
        assert "error" in d
        assert "local_vars" in d
        assert "execution_time_ms" in d
