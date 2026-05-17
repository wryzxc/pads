"""测试 step_evaluator"""
import pandas as pd
import numpy as np
from step_evaluator import StepEvaluator
from data_generator.generator import DataGenerator
from code_executor import CodeExecutor

gen = DataGenerator()
executor = CodeExecutor()
evaluator = StepEvaluator()

# Generate data
data_result = gen.generate("project_1")
data = data_result["data"]
columns = data_result["columns"]

# Test code that should fail step 2
code_fail = 'df_clean = df.copy()\ndf_clean["amount"] = 100'
result = executor.execute(code_fail, data, columns, "project_1")
print("Fail code executed, error:", result.error)
print("Local vars:", list(result.local_vars.keys()))

try:
    eval_result = evaluator.evaluate_step("project_1", 2, result.local_vars, pd.DataFrame(data))
    print("Eval result:", eval_result)
except Exception as e:
    print("ERROR:", e)
    import traceback
    traceback.print_exc()

# Test code that should pass step 2
code_pass = '''import numpy as np
df_clean = df.copy()
df_clean['amount'] = df_clean['amount'].str.replace(r'[$€,]', '', regex=True)
df_clean['amount'] = pd.to_numeric(df_clean['amount'], errors='coerce')
'''
result2 = executor.execute(code_pass, data, columns, "project_1")
print("\nPass code executed, error:", result2.error)
print("Local vars:", list(result2.local_vars.keys()))

try:
    eval_result2 = evaluator.evaluate_step("project_1", 2, result2.local_vars, pd.DataFrame(data))
    print("Eval result:", eval_result2)
except Exception as e:
    print("ERROR:", e)
    import traceback
    traceback.print_exc()
