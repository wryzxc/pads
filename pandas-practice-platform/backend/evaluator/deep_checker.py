"""
深度数据验证工具

提供基于数据内容的评测，而非仅检查变量名。
"""

import pandas as pd
import numpy as np
from typing import Dict, Any, List, Callable, Optional


class DeepChecker:
    """深度数据检查器"""

    @staticmethod
    def check_column_exists(df: pd.DataFrame, column: str) -> bool:
        """检查列是否存在"""
        return column in df.columns

    @staticmethod
    def check_column_type(df: pd.DataFrame, column: str,
                          expected_type: str) -> tuple[bool, str]:
        """检查列的数据类型

        Args:
            df: DataFrame
            column: 列名
            expected_type: 'numeric', 'datetime', 'string', 'categorical'

        Returns:
            (是否通过, 消息)
        """
        if column not in df.columns:
            return False, f"列 '{column}' 不存在"

        col = df[column]
        type_checks = {
            'numeric': pd.api.types.is_numeric_dtype,
            'datetime': pd.api.types.is_datetime64_any_dtype,
            'string': lambda x: pd.api.types.is_string_dtype(x) or pd.api.types.is_object_dtype(x),
            'categorical': pd.api.types.is_categorical_dtype,
        }

        if expected_type not in type_checks:
            return False, f"未知的类型检查: {expected_type}"

        if type_checks[expected_type](col):
            return True, f"列 '{column}' 类型正确 ({expected_type})"
        else:
            actual = col.dtype
            return False, f"列 '{column}' 类型错误: 期望 {expected_type}, 实际 {actual}"

    @staticmethod
    def check_no_missing(df: pd.DataFrame, column: str) -> tuple[bool, str]:
        """检查列是否无缺失值"""
        if column not in df.columns:
            return False, f"列 '{column}' 不存在"

        missing = df[column].isna().sum()
        if missing == 0:
            return True, f"列 '{column}' 无缺失值"
        else:
            return False, f"列 '{column}' 有 {missing} 个缺失值"

    @staticmethod
    def check_value_range(df: pd.DataFrame, column: str,
                          min_val=None, max_val=None) -> tuple[bool, str]:
        """检查列值是否在范围内"""
        if column not in df.columns:
            return False, f"列 '{column}' 不存在"

        col = df[column].dropna()
        if len(col) == 0:
            return False, f"列 '{column}' 无有效数据"

        messages = []
        if min_val is not None and col.min() < min_val:
            messages.append(f"最小值 {col.min()} < {min_val}")
        if max_val is not None and col.max() > max_val:
            messages.append(f"最大值 {col.max()} > {max_val}")

        if messages:
            return False, f"列 '{column}' 值范围错误: {', '.join(messages)}"
        return True, f"列 '{column}' 值范围正确"

    @staticmethod
    def check_no_future_dates(df: pd.DataFrame, column: str,
                              reference_date: Optional[pd.Timestamp] = None) -> tuple[bool, str]:
        """检查日期列是否无未来日期"""
        if column not in df.columns:
            return False, f"列 '{column}' 不存在"

        if not pd.api.types.is_datetime64_any_dtype(df[column]):
            return False, f"列 '{column}' 不是日期类型"

        ref = reference_date or pd.Timestamp.now()
        future = df[column] > ref
        count = future.sum()

        if count == 0:
            return True, f"列 '{column}' 无未来日期"
        else:
            return False, f"列 '{column}' 有 {count} 个未来日期"

    @staticmethod
    def check_row_count(df: pd.DataFrame, expected_min: int = 0,
                        expected_max: Optional[int] = None) -> tuple[bool, str]:
        """检查行数是否在预期范围内"""
        n = len(df)
        if n < expected_min:
            return False, f"行数 {n} < 最小值 {expected_min}"
        if expected_max is not None and n > expected_max:
            return False, f"行数 {n} > 最大值 {expected_max}"
        return True, f"行数 {n} 在预期范围内"

    @staticmethod
    def check_dataframe_similarity(df1: pd.DataFrame, df2: pd.DataFrame,
                                   rtol: float = 1e-5, atol: float = 1e-8) -> tuple[bool, str]:
        """检查两个DataFrame是否相似（用于与参考答案对比）"""
        if df1 is None or df2 is None:
            return False, "DataFrame 为 None"

        if set(df1.columns) != set(df2.columns):
            only_in_1 = set(df1.columns) - set(df2.columns)
            only_in_2 = set(df2.columns) - set(df1.columns)
            msg = "列不匹配"
            if only_in_1:
                msg += f"; 只在结果中: {only_in_1}"
            if only_in_2:
                msg += f"; 只在答案中: {only_in_2}"
            return False, msg

        if len(df1) != len(df2):
            return False, f"行数不匹配: 结果 {len(df1)}, 答案 {len(df2)}"

        # 比较数值列
        numeric_cols = df1.select_dtypes(include=[np.number]).columns
        for col in numeric_cols:
            if not np.allclose(df1[col].fillna(0), df2[col].fillna(0),
                               rtol=rtol, atol=atol, equal_nan=True):
                diff = (df1[col].fillna(0) - df2[col].fillna(0)).abs().max()
                return False, f"列 '{col}' 数值不匹配 (最大差异: {diff:.6f})"

        return True, "DataFrame 与参考答案匹配"

    @staticmethod
    def check_unique_values(df: pd.DataFrame, column: str,
                            expected_min: Optional[int] = None,
                            expected_max: Optional[int] = None) -> tuple[bool, str]:
        """检查唯一值数量"""
        if column not in df.columns:
            return False, f"列 '{column}' 不存在"

        n_unique = df[column].nunique()
        if expected_min is not None and n_unique < expected_min:
            return False, f"列 '{column}' 唯一值 {n_unique} < {expected_min}"
        if expected_max is not None and n_unique > expected_max:
            return False, f"列 '{column}' 唯一值 {n_unique} > {expected_max}"
        return True, f"列 '{column}' 唯一值数量 {n_unique} 正确"

    @staticmethod
    def evaluate_checks(checks: List[tuple[bool, str]],
                        weights: Optional[List[float]] = None) -> Dict[str, Any]:
        """批量评估检查结果

        Args:
            checks: (是否通过, 消息) 的列表
            weights: 每个检查的权重，None 表示等权重

        Returns:
            评测结果字典
        """
        if weights is None:
            weights = [1.0] * len(checks)

        total_weight = sum(weights)
        passed_weight = sum(w for (passed, _), w in zip(checks, weights) if bool(passed))

        score = (passed_weight / total_weight * 100) if total_weight > 0 else 0
        messages = [msg for _, msg in checks]
        all_passed = all(bool(passed) for passed, _ in checks)

        return {
            "success": score >= 60,
            "score": round(score, 1),
            "message": "; ".join(messages),
            "details": {
                "checks": [{"passed": bool(p), "message": m} for p, m in checks],
                "step_level": True
            }
        }
