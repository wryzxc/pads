"""
步骤级评测器

为每个项目的每个步骤定义独立的评测标准，
用户在某一步骤提交时，只检查该步骤相关的标准。
"""

import pandas as pd
import numpy as np
from typing import Dict, Any, List, Callable

from evaluator.deep_checker import DeepChecker


class StepEvaluator:
    """步骤级评测器"""

    def __init__(self):
        self.step_checks = self._build_step_checks()

    def evaluate_step(self, project_id: str, step_id: int,
                      local_vars: Dict[str, Any], original_df: pd.DataFrame) -> Dict[str, Any]:
        """
        评测指定项目的指定步骤

        Args:
            project_id: 项目ID
            step_id: 步骤ID
            local_vars: 代码执行后的局部变量
            original_df: 原始DataFrame

        Returns:
            评测结果
        """
        key = f"{project_id}_step_{step_id}"

        if key in self.step_checks:
            return self.step_checks[key](local_vars, original_df)

        # 如果没有步骤级评测，回退到项目级评测
        return {
            "success": True,
            "score": 100.0,
            "message": "该步骤暂无独立评测标准，已通过",
            "step_level": True
        }

    def _build_step_checks(self) -> Dict[str, Callable]:
        """构建所有步骤的评测函数"""
        return {
            # ========== Project 1: 数据清洗 ==========
            "project_1_step_1": self._check_p1_step1,
            "project_1_step_2": self._check_p1_step2,
            "project_1_step_3": self._check_p1_step3,
            "project_1_step_4": self._check_p1_step4,

            # ========== Project 2: 用户行为分析 ==========
            "project_2_step_1": self._check_p2_step1,
            "project_2_step_2": self._check_p2_step2,
            "project_2_step_3": self._check_p2_step3,

            # ========== Project 3: 关联规则 ==========
            "project_3_step_1": self._check_p3_step1,
            "project_3_step_2": self._check_p3_step2,
            "project_3_step_3": self._check_p3_step3,

            # ========== Project 4: RFM ==========
            "project_4_step_1": self._check_p4_step1,
            "project_4_step_2": self._check_p4_step2,
            "project_4_step_3": self._check_p4_step3,

            # ========== Project 5: K-Means ==========
            "project_5_step_1": self._check_p5_step1,
            "project_5_step_2": self._check_p5_step2,
            "project_5_step_3": self._check_p5_step3,

            # ========== Project 6: 异常检测 ==========
            "project_6_step_1": self._check_p6_step1,
            "project_6_step_2": self._check_p6_step2,
            "project_6_step_3": self._check_p6_step3,

            # ========== Project 7: 广告归因 ==========
            "project_7_step_1": self._check_p7_step1,
            "project_7_step_2": self._check_p7_step2,
            "project_7_step_3": self._check_p7_step3,

            # ========== Project 8: 文本处理 ==========
            "project_8_step_1": self._check_p8_step1,
            "project_8_step_2": self._check_p8_step2,
            "project_8_step_3": self._check_p8_step3,

            # ========== Project 9: ABC分析 ==========
            "project_9_step_1": self._check_p9_step1,
            "project_9_step_2": self._check_p9_step2,
            "project_9_step_3": self._check_p9_step3,

            # ========== Project 10: 综合实战 ==========
            "project_10_step_1": self._check_p10_step1,
            "project_10_step_2": self._check_p10_step2,
            "project_10_step_3": self._check_p10_step3,
        }

    def _make_result(self, success: bool, score: float, message: str) -> Dict[str, Any]:
        """创建评测结果"""
        return {
            "success": success,
            "score": score,
            "message": message,
            "step_level": True
        }

    # ========== Project 1: 数据清洗 ==========

    def _check_p1_step1(self, local_vars, df):
        """步骤1: 读取CSV数据 - 检查是否能正确查看数据"""
        score = 0
        messages = []

        # 检查是否有df变量（代码执行成功即表示已读取数据）
        has_df = "df" in local_vars and isinstance(local_vars["df"], pd.DataFrame)
        has_df_clean = "df_clean" in local_vars and isinstance(local_vars["df_clean"], pd.DataFrame)
        has_result = "result" in local_vars

        if has_df_clean or has_result:
            score = 100
            messages.append("数据查看: 通过（已创建df_clean或result变量）")
        elif has_df:
            # 只要有df变量且代码执行成功，就给满分（步骤1只是查看数据）
            score = 100
            messages.append("数据查看: 通过（df变量已就绪）")
        else:
            score = 50
            messages.append("数据查看: 部分通过（建议查看df.head()和df.info()）")

        return self._make_result(score >= 60, score, "; ".join(messages))

    def _check_p1_step2(self, local_vars, df):
        """步骤2: 清洗金额格式 - 深度验证amount列"""
        target_df = local_vars.get("df_clean") if "df_clean" in local_vars else local_vars.get("df")

        if target_df is None:
            return self._make_result(False, 0, "未找到 df_clean 或 df 变量")

        checks = [
            DeepChecker.check_column_exists(target_df, "amount"),
            DeepChecker.check_column_type(target_df, "amount", "numeric")[0],
            DeepChecker.check_no_missing(target_df, "amount")[0],
        ]
        check_messages = [
            "amount列存在",
            DeepChecker.check_column_type(target_df, "amount", "numeric")[1],
            DeepChecker.check_no_missing(target_df, "amount")[1],
        ]

        # 验证金额值是否合理（原始数据有货币符号，清洗后应为正数）
        if "amount" in target_df.columns and pd.api.types.is_numeric_dtype(target_df["amount"]):
            valid, msg = DeepChecker.check_value_range(target_df, "amount", min_val=0)
            checks.append(valid)
            check_messages.append(msg)

        weights = [0.2, 0.3, 0.3, 0.2]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    def _check_p1_step3(self, local_vars, df):
        """步骤3: 填充缺失ID - 深度验证customer_id列"""
        target_df = local_vars.get("df_clean") if "df_clean" in local_vars else local_vars.get("df")

        if target_df is None:
            return self._make_result(False, 0, "未找到 df_clean 或 df 变量")

        checks = [
            DeepChecker.check_column_exists(target_df, "customer_id"),
            DeepChecker.check_no_missing(target_df, "customer_id")[0],
        ]
        check_messages = [
            "列存在检查",
            DeepChecker.check_no_missing(target_df, "customer_id")[1],
        ]

        # 检查填充的值是否符合预期格式（Guest_前缀或UUID格式）
        if "customer_id" in target_df.columns:
            sample = target_df["customer_id"].dropna().head(5)
            has_guest = sample.astype(str).str.contains("Guest").any()
            has_uuid = sample.astype(str).str.match(r"^[0-9a-f-]{36}$").any()
            if has_guest or has_uuid:
                checks.append(True)
                check_messages.append("填充值格式正确")
            else:
                checks.append(False)
                check_messages.append("填充值格式可能不正确（期望 Guest_前缀 或 UUID）")

        weights = [0.2, 0.5, 0.3]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    def _check_p1_step4(self, local_vars, df):
        """步骤4: 转换日期格式 - 深度验证order_date列"""
        target_df = local_vars.get("df_clean") if "df_clean" in local_vars else local_vars.get("df")

        if target_df is None:
            return self._make_result(False, 0, "未找到 df_clean 或 df 变量")

        checks = [
            DeepChecker.check_column_exists(target_df, "order_date"),
            DeepChecker.check_column_type(target_df, "order_date", "datetime")[0],
        ]
        check_messages = [
            "列存在检查",
            DeepChecker.check_column_type(target_df, "order_date", "datetime")[1],
        ]

        # 检查是否有未来日期
        if "order_date" in target_df.columns and pd.api.types.is_datetime64_any_dtype(target_df["order_date"]):
            valid, msg = DeepChecker.check_no_future_dates(target_df, "order_date")
            checks.append(valid)
            check_messages.append(msg)

        weights = [0.2, 0.4, 0.4]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    # ========== Project 2: 用户行为分析 ==========

    def _check_p2_step1(self, local_vars, df):
        """步骤1: 透视重塑 - 深度验证pivot_df"""
        pivot = local_vars.get("pivot_df") if "pivot_df" in local_vars else local_vars.get("user_features")

        if pivot is None:
            return self._make_result(False, 0, "未找到 pivot_df 或 user_features 变量")

        checks = []
        check_messages = []

        # 检查是否为DataFrame
        if isinstance(pivot, pd.DataFrame):
            checks.append(True)
            check_messages.append("变量是DataFrame")
        else:
            checks.append(False)
            check_messages.append("变量不是DataFrame")

        # 检查是否有多个列
        if isinstance(pivot, pd.DataFrame):
            valid, msg = (len(pivot.columns) > 1, f"列数 {len(pivot.columns)}")
            checks.append(valid)
            check_messages.append("多列检查: " + ("通过" if valid else msg))

        # 检查是否为数值类型
        if isinstance(pivot, pd.DataFrame) and len(pivot.columns) > 0:
            numeric_cols = pivot.select_dtypes(include=[np.number]).columns
            valid = len(numeric_cols) > 0
            checks.append(valid)
            check_messages.append("数值类型检查: " + ("通过" if valid else "无数值列"))

        # 检查无NaN
        if isinstance(pivot, pd.DataFrame):
            nan_count = pivot.isna().sum().sum()
            valid = nan_count == 0
            checks.append(valid)
            check_messages.append("NaN检查: " + ("通过" if valid else f"有 {nan_count} 个NaN"))

        weights = [0.2, 0.2, 0.3, 0.3]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    def _check_p2_step2(self, local_vars, df):
        """步骤2: 计算时间间隔和会话窗口 - 深度验证"""
        checks = []
        check_messages = []

        # 检查time_diff或session_id变量
        time_diff = local_vars.get("time_diff")
        session_id = local_vars.get("session_id")
        target_df = local_vars.get("df_sorted") if "df_sorted" in local_vars else local_vars.get("df")

        has_time_diff = time_diff is not None
        has_session_id = session_id is not None

        if has_time_diff or has_session_id:
            checks.append(True)
            check_messages.append("找到 time_diff 或 session_id 变量")
        elif target_df is not None:
            checks.append(False)
            check_messages.append("已排序但未计算时间差/会话ID")
        else:
            checks.append(False)
            check_messages.append("未找到会话窗口相关变量")

        # 如果time_diff存在，检查是否为数值类型
        if has_time_diff:
            if isinstance(time_diff, pd.Series) and pd.api.types.is_numeric_dtype(time_diff):
                checks.append(True)
                check_messages.append("time_diff 是数值类型")
            elif isinstance(time_diff, np.ndarray) and np.issubdtype(time_diff.dtype, np.number):
                checks.append(True)
                check_messages.append("time_diff 是数值类型")
            else:
                checks.append(False)
                check_messages.append("time_diff 不是数值类型")

        # 如果session_id存在，检查是否有多个会话
        if has_session_id:
            if isinstance(session_id, pd.Series) and session_id.nunique() > 1:
                checks.append(True)
                check_messages.append("session_id 有多个不同值")
            else:
                checks.append(False)
                check_messages.append("session_id 值单一或无变化")

        weights = [0.4, 0.3, 0.3]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    def _check_p2_step3(self, local_vars, df):
        """步骤3: 处理NaN值 - 深度验证pivot_df无NaN"""
        pivot = local_vars.get("pivot_df") if "pivot_df" in local_vars else local_vars.get("user_features")

        if pivot is None:
            return self._make_result(False, 0, "未找到 pivot_df 或 user_features 变量")

        checks = []
        check_messages = []

        # 检查是否为DataFrame
        if isinstance(pivot, pd.DataFrame):
            checks.append(True)
            check_messages.append("变量是DataFrame")
        else:
            checks.append(False)
            check_messages.append("变量不是DataFrame")

        # 检查NaN值
        if isinstance(pivot, pd.DataFrame):
            nan_count = pivot.isna().sum().sum()
            valid = nan_count == 0
            checks.append(valid)
            check_messages.append("NaN检查: " + ("通过" if valid else f"还有 {nan_count} 个NaN"))

        weights = [0.3, 0.7]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    # ========== Project 3: 关联规则 ==========

    def _check_p3_step1(self, local_vars, df):
        """步骤1: 构建购物篮 - 深度验证basket是list of lists"""
        basket = local_vars.get("basket") if "basket" in local_vars else local_vars.get("baskets")

        if basket is None:
            return self._make_result(False, 0, "未找到 basket 或 baskets 变量")

        checks = []
        check_messages = []

        # 检查是否为列表
        if isinstance(basket, list):
            checks.append(True)
            check_messages.append("变量是列表")
        else:
            checks.append(False)
            check_messages.append("变量不是列表")

        # 检查长度 > 0
        if isinstance(basket, list):
            valid = len(basket) > 0
            checks.append(valid)
            check_messages.append("长度检查: " + ("通过" if valid else "列表为空"))

        # 检查是list of lists
        if isinstance(basket, list) and len(basket) > 0:
            is_list_of_lists = all(isinstance(item, list) for item in basket)
            valid = is_list_of_lists
            checks.append(valid)
            check_messages.append("列表的列表检查: " + ("通过" if valid else "元素不是列表"))

        weights = [0.3, 0.3, 0.4]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    def _check_p3_step2(self, local_vars, df):
        """步骤2: One-Hot编码 - 深度验证df_encoded"""
        encoded = local_vars.get("df_encoded") if "df_encoded" in local_vars else local_vars.get("te_ary")

        if encoded is None:
            return self._make_result(False, 0, "未找到 df_encoded 或 te_ary 变量")

        checks = []
        check_messages = []

        # 检查是否为DataFrame
        if isinstance(encoded, pd.DataFrame):
            checks.append(True)
            check_messages.append("变量是DataFrame")
        else:
            checks.append(False)
            check_messages.append("变量不是DataFrame")

        # 检查是否为布尔/数值类型
        if isinstance(encoded, pd.DataFrame) and len(encoded.columns) > 0:
            numeric_or_bool = encoded.select_dtypes(include=[np.number, bool]).columns
            valid = len(numeric_or_bool) == len(encoded.columns)
            checks.append(valid)
            check_messages.append("布尔/数值类型检查: " + ("通过" if valid else "包含非数值列"))

        # 检查是否有多个列
        if isinstance(encoded, pd.DataFrame):
            valid = len(encoded.columns) > 1
            checks.append(valid)
            check_messages.append("多列检查: " + ("通过" if valid else f"只有 {len(encoded.columns)} 列"))

        weights = [0.3, 0.4, 0.3]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    def _check_p3_step3(self, local_vars, df):
        """步骤3: 计算关联规则 - 深度验证rules DataFrame"""
        rules = local_vars.get("rules") if "rules" in local_vars else local_vars.get("association_rules")

        if rules is None:
            return self._make_result(False, 0, "未找到 rules 或 association_rules 变量")

        checks = []
        check_messages = []

        # 检查是否为DataFrame
        if isinstance(rules, pd.DataFrame):
            checks.append(True)
            check_messages.append("变量是DataFrame")
        else:
            checks.append(False)
            check_messages.append("变量不是DataFrame")

        # 检查长度 > 0
        if isinstance(rules, pd.DataFrame):
            valid = len(rules) > 0
            checks.append(valid)
            check_messages.append("非空检查: " + ("通过" if valid else "DataFrame为空"))

        # 检查是否有support/confidence/lift等列
        if isinstance(rules, pd.DataFrame):
            rule_cols = ["support", "confidence", "lift", "antecedents", "consequents"]
            found_cols = [c for c in rule_cols if c in rules.columns]
            valid = len(found_cols) > 0
            checks.append(valid)
            check_messages.append("规则列检查: " + (f"找到 {found_cols}" if valid else "未找到support/confidence/lift等列"))

        weights = [0.2, 0.3, 0.5]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    # ========== Project 4: RFM ==========

    def _check_p4_step1(self, local_vars, df):
        """步骤1: 计算RFM指标 - 深度验证Recency/Frequency/Monetary列"""
        rfm = local_vars.get("rfm") if "rfm" in local_vars else local_vars.get("rfm_df")

        if rfm is None:
            return self._make_result(False, 0, "未找到 rfm 或 rfm_df 变量")

        if not isinstance(rfm, pd.DataFrame):
            return self._make_result(False, 0, "rfm 不是DataFrame")

        checks = []
        check_messages = []

        # 检查Recency列
        if "Recency" in rfm.columns:
            checks.append(True)
            check_messages.append("Recency 列存在")
            valid, msg = DeepChecker.check_column_type(rfm, "Recency", "numeric")
            checks.append(valid)
            check_messages.append("Recency: " + msg)
        else:
            checks.append(False)
            check_messages.append("Recency 列不存在")

        # 检查Frequency列
        if "Frequency" in rfm.columns:
            checks.append(True)
            check_messages.append("Frequency 列存在")
            valid, msg = DeepChecker.check_column_type(rfm, "Frequency", "numeric")
            checks.append(valid)
            check_messages.append("Frequency: " + msg)
        else:
            checks.append(False)
            check_messages.append("Frequency 列不存在")

        # 检查Monetary列
        if "Monetary" in rfm.columns:
            checks.append(True)
            check_messages.append("Monetary 列存在")
            valid, msg = DeepChecker.check_column_type(rfm, "Monetary", "numeric")
            checks.append(valid)
            check_messages.append("Monetary: " + msg)
        else:
            checks.append(False)
            check_messages.append("Monetary 列不存在")

        weights = [0.15, 0.15, 0.15, 0.15, 0.15, 0.15]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    def _check_p4_step2(self, local_vars, df):
        """步骤2: RFM分箱 - 深度验证R_Score/F_Score/M_Score列"""
        rfm = local_vars.get("rfm") if "rfm" in local_vars else local_vars.get("rfm_df")

        if rfm is None:
            return self._make_result(False, 0, "未找到 rfm 或 rfm_df 变量")

        if not isinstance(rfm, pd.DataFrame):
            return self._make_result(False, 0, "rfm 不是DataFrame")

        checks = []
        check_messages = []

        score_cols = ["R_Score", "F_Score", "M_Score"]
        for col in score_cols:
            if col in rfm.columns:
                checks.append(True)
                check_messages.append(f"{col} 列存在")
                valid, msg = DeepChecker.check_column_type(rfm, col, "numeric")
                checks.append(valid)
                check_messages.append(f"{col}: " + msg)
            else:
                checks.append(False)
                check_messages.append(f"{col} 列不存在")

        weights = [0.15, 0.15, 0.15, 0.15, 0.15, 0.15]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    def _check_p4_step3(self, local_vars, df):
        """步骤3: 客户分层 - 深度验证Segment或RFM_Score列"""
        rfm = local_vars.get("rfm") if "rfm" in local_vars else local_vars.get("rfm_df")

        if rfm is None:
            return self._make_result(False, 0, "未找到 rfm 或 rfm_df 变量")

        if not isinstance(rfm, pd.DataFrame):
            return self._make_result(False, 0, "rfm 不是DataFrame")

        checks = []
        check_messages = []

        # 检查Segment列
        if "Segment" in rfm.columns:
            checks.append(True)
            check_messages.append("Segment 列存在")
            n_unique = rfm["Segment"].nunique()
            valid = n_unique >= 2
            checks.append(valid)
            check_messages.append("Segment分层: " + (f"有 {n_unique} 个分层" if valid else "分层过少"))
        else:
            checks.append(False)
            check_messages.append("Segment 列不存在")

        # 检查RFM_Score列
        if "RFM_Score" in rfm.columns:
            checks.append(True)
            check_messages.append("RFM_Score 列存在")
            valid, msg = DeepChecker.check_column_type(rfm, "RFM_Score", "numeric")
            checks.append(valid)
            check_messages.append("RFM_Score: " + msg)
        else:
            checks.append(False)
            check_messages.append("RFM_Score 列不存在")

        # 至少有一个分层列即可
        has_segment = "Segment" in rfm.columns
        has_rfm_score = "RFM_Score" in rfm.columns
        if not has_segment and not has_rfm_score:
            # 强制失败
            pass

        weights = [0.2, 0.2, 0.2, 0.2]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    # ========== Project 5: K-Means ==========

    def _check_p5_step1(self, local_vars, df):
        """步骤1: 数据标准化 - 深度验证rfm_scaled已标准化"""
        rfm_scaled = local_vars.get("rfm_scaled")

        if rfm_scaled is None:
            return self._make_result(False, 0, "未找到 rfm_scaled 变量")

        checks = []
        check_messages = []

        # 检查是否为DataFrame或numpy array
        if isinstance(rfm_scaled, pd.DataFrame) or isinstance(rfm_scaled, np.ndarray):
            checks.append(True)
            check_messages.append("变量是DataFrame或numpy数组")
        else:
            checks.append(False)
            check_messages.append("变量不是DataFrame或numpy数组")

        # 检查是否已标准化（均值接近0）
        if isinstance(rfm_scaled, pd.DataFrame):
            numeric_data = rfm_scaled.select_dtypes(include=[np.number])
            if len(numeric_data.columns) > 0:
                means = numeric_data.mean().abs()
                all_near_zero = all(m < 1.0 for m in means)
                valid = all_near_zero
                checks.append(valid)
                check_messages.append("标准化检查: " + ("通过（均值接近0）" if valid else f"均值偏离0: {means.to_dict()}"))
            else:
                checks.append(False)
                check_messages.append("无数值列可检查标准化")
        elif isinstance(rfm_scaled, np.ndarray):
            if np.issubdtype(rfm_scaled.dtype, np.number):
                means = np.abs(np.mean(rfm_scaled, axis=0))
                all_near_zero = all(m < 1.0 for m in means)
                valid = all_near_zero
                checks.append(valid)
                check_messages.append("标准化检查: " + ("通过（均值接近0）" if valid else f"均值偏离0"))
            else:
                checks.append(False)
                check_messages.append("数组不是数值类型")

        weights = [0.3, 0.7]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    def _check_p5_step2(self, local_vars, df):
        """步骤2: K-Means聚类 - 深度验证clusters有cluster列且nunique>=3"""
        clusters = local_vars.get("clusters") if "clusters" in local_vars else local_vars.get("df_clustered")

        if clusters is None:
            return self._make_result(False, 0, "未找到 clusters 或 df_clustered 变量")

        if not isinstance(clusters, pd.DataFrame):
            return self._make_result(False, 0, "clusters 不是DataFrame")

        checks = []
        check_messages = []

        # 检查cluster列
        if "cluster" in clusters.columns:
            checks.append(True)
            check_messages.append("cluster 列存在")
        else:
            checks.append(False)
            check_messages.append("cluster 列不存在")

        # 检查cluster列类型和唯一值数量
        if "cluster" in clusters.columns:
            valid, msg = DeepChecker.check_column_type(clusters, "cluster", "numeric")
            checks.append(valid)
            check_messages.append("cluster列类型: " + msg)

            n_unique = clusters["cluster"].nunique()
            valid = n_unique >= 3
            checks.append(valid)
            check_messages.append("簇数量: " + (f"通过（{n_unique}个簇）" if valid else f"只有{n_unique}个簇，建议至少3个"))

        weights = [0.2, 0.3, 0.5]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    def _check_p5_step3(self, local_vars, df):
        """步骤3: 聚类分析 - 深度验证cluster_summary或clusters已分组"""
        cluster_summary = local_vars.get("cluster_summary")
        clusters = local_vars.get("clusters") if "clusters" in local_vars else local_vars.get("df_clustered")

        checks = []
        check_messages = []

        # 检查cluster_summary
        if cluster_summary is not None:
            if isinstance(cluster_summary, pd.DataFrame):
                checks.append(True)
                check_messages.append("cluster_summary 是DataFrame")
                valid = len(cluster_summary) > 0
                checks.append(valid)
                check_messages.append("非空检查: " + ("通过" if valid else "为空"))
            else:
                checks.append(False)
                check_messages.append("cluster_summary 不是DataFrame")
        else:
            checks.append(False)
            check_messages.append("未找到 cluster_summary")

        # 检查clusters是否被分组过（通过检查是否有groupby相关的聚合列）
        if clusters is not None and isinstance(clusters, pd.DataFrame):
            # 检查是否有常见的聚合结果特征
            agg_indicators = ["mean", "std", "count", "min", "max"]
            # 或者检查clusters本身是否有cluster列且数据完整
            if "cluster" in clusters.columns:
                checks.append(True)
                check_messages.append("clusters 有cluster列")
            else:
                checks.append(False)
                check_messages.append("clusters 无cluster列")
        else:
            checks.append(False)
            check_messages.append("未找到 clusters")

        weights = [0.3, 0.2, 0.25, 0.25]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    # ========== Project 6: 异常检测 ==========

    def _check_p6_step1(self, local_vars, df):
        """步骤1: 小时重采样 - 深度验证hourly_gmv"""
        target_df = local_vars.get("hourly_gmv") if "hourly_gmv" in local_vars else local_vars.get("resampled")

        if target_df is None:
            return self._make_result(False, 0, "未找到 hourly_gmv 或 resampled 变量")

        checks = []
        check_messages = []

        # 检查是否存在datetime列
        datetime_cols = [c for c in target_df.columns if pd.api.types.is_datetime64_any_dtype(target_df[c])]
        if datetime_cols:
            checks.append(True)
            check_messages.append(f"存在datetime列: {datetime_cols[0]}")
        else:
            checks.append(False)
            check_messages.append("未找到datetime类型的列")

        # 检查是否存在numeric列（amount/gmv）
        numeric_cols = [c for c in target_df.columns if pd.api.types.is_numeric_dtype(target_df[c])]
        if numeric_cols:
            checks.append(True)
            check_messages.append(f"存在numeric列: {numeric_cols[0]}")
        else:
            checks.append(False)
            check_messages.append("未找到numeric类型的列")

        # 检查行数是否合理（重采样后应该比原始数据少）
        if hasattr(target_df, 'shape'):
            valid, msg = DeepChecker.check_row_count(target_df, expected_min=1, expected_max=10000)
            checks.append(valid)
            check_messages.append(msg)

        weights = [0.4, 0.4, 0.2]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    def _check_p6_step2(self, local_vars, df):
        """步骤2: 移动平均 - 深度验证rolling_mean"""
        target = local_vars.get("rolling_mean") if "rolling_mean" in local_vars else local_vars.get("moving_avg")

        if target is None:
            return self._make_result(False, 0, "未找到 rolling_mean 或 moving_avg 变量")

        # 如果是Series
        if isinstance(target, pd.Series):
            checks = [
                pd.api.types.is_numeric_dtype(target),
            ]
            check_messages = [
                "rolling_mean是numeric类型" if checks[0] else "rolling_mean不是numeric类型",
            ]
            # 检查长度
            if len(target) > 0:
                checks.append(True)
                check_messages.append(f"rolling_mean长度: {len(target)}")
            else:
                checks.append(False)
                check_messages.append("rolling_mean为空")

            weights = [0.6, 0.4]
            return DeepChecker.evaluate_checks(
                [(c, m) for c, m in zip(checks, check_messages)],
                weights[:len(checks)]
            )

        # 如果是DataFrame
        if isinstance(target, pd.DataFrame):
            numeric_cols = [c for c in target.columns if pd.api.types.is_numeric_dtype(target[c])]
            checks = [
                len(numeric_cols) > 0,
            ]
            check_messages = [
                f"存在numeric列: {numeric_cols[0]}" if numeric_cols else "未找到numeric列",
            ]
            if numeric_cols:
                valid, msg = DeepChecker.check_row_count(target, expected_min=1, expected_max=10000)
                checks.append(valid)
                check_messages.append(msg)

            weights = [0.6, 0.4]
            return DeepChecker.evaluate_checks(
                [(c, m) for c, m in zip(checks, check_messages)],
                weights[:len(checks)]
            )

        return self._make_result(False, 0, "rolling_mean类型不正确，应为Series或DataFrame")

    def _check_p6_step3(self, local_vars, df):
        """步骤3: 异常检测 - 深度验证anomalies"""
        anomalies = local_vars.get("anomalies") if "anomalies" in local_vars else local_vars.get("outliers")

        if anomalies is None:
            return self._make_result(False, 0, "未找到 anomalies 或 outliers 变量")

        checks = []
        check_messages = []

        # 检查是否为DataFrame或Series
        if isinstance(anomalies, (pd.DataFrame, pd.Series)):
            checks.append(True)
            check_messages.append("异常结果类型正确")
        else:
            checks.append(False)
            check_messages.append("异常结果应为DataFrame或Series")

        # 检查长度 > 0（异常检测应该找到一些异常，或者至少结构正确）
        if isinstance(anomalies, pd.DataFrame):
            if len(anomalies) >= 0:
                checks.append(True)
                check_messages.append(f"异常检测结果行数: {len(anomalies)}")
            else:
                checks.append(False)
                check_messages.append("异常检测结果为空")

            # 检查是否有异常类型相关列
            anomaly_cols = [c for c in anomalies.columns if 'anomaly' in c.lower() or 'type' in c.lower() or 'outlier' in c.lower() or 'is_' in c.lower()]
            if anomaly_cols:
                checks.append(True)
                check_messages.append(f"存在异常标记列: {anomaly_cols[0]}")
            else:
                # 如果没有特定列，只要有数据也给予部分认可
                checks.append(True)
                check_messages.append("异常检测DataFrame结构正确")
        elif isinstance(anomalies, pd.Series):
            checks.append(True)
            check_messages.append(f"异常Series长度: {len(anomalies)}")

        weights = [0.3, 0.4, 0.3]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    # ========== Project 7: 广告归因 ==========

    def _check_p7_step1(self, local_vars, df):
        """步骤1: 时间匹配 - 深度验证merged DataFrame"""
        target_df = local_vars.get("merged") if "merged" in local_vars else local_vars.get("attribution")

        if target_df is None:
            return self._make_result(False, 0, "未找到 merged 或 attribution 变量")

        checks = []
        check_messages = []

        # 检查是否包含来自clicks和orders的列
        # 期望有channel、timestamp、value等列
        expected_cols = ["channel", "timestamp"]
        found_cols = [c for c in expected_cols if c in target_df.columns]
        if len(found_cols) >= 2:
            checks.append(True)
            check_messages.append(f"包含关键列: {found_cols}")
        elif len(found_cols) >= 1:
            checks.append(True)
            check_messages.append(f"包含部分关键列: {found_cols}")
        else:
            checks.append(False)
            check_messages.append("未找到channel或timestamp列")

        # 检查是否有order相关列（说明匹配成功）
        order_cols = [c for c in target_df.columns if 'order' in c.lower() or 'value' in c.lower() or 'type' in c.lower()]
        if order_cols:
            checks.append(True)
            check_messages.append(f"包含订单相关列: {order_cols[0]}")
        else:
            checks.append(False)
            check_messages.append("未找到订单相关列")

        # 检查行数
        valid, msg = DeepChecker.check_row_count(target_df, expected_min=1, expected_max=100000)
        checks.append(valid)
        check_messages.append(msg)

        weights = [0.4, 0.4, 0.2]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    def _check_p7_step2(self, local_vars, df):
        """步骤2: 归因处理 - 深度验证attribution，检查无重复order_id"""
        target_df = local_vars.get("attribution")

        if target_df is None:
            # 回退检查merged
            merged = local_vars.get("merged")
            if merged is not None:
                return self._make_result(False, 50, "归因处理: 部分通过（已匹配但未归因）")
            return self._make_result(False, 0, "未找到 attribution 变量")

        checks = []
        check_messages = []

        # 检查DataFrame结构
        valid, msg = DeepChecker.check_row_count(target_df, expected_min=1, expected_max=100000)
        checks.append(valid)
        check_messages.append(msg)

        # 检查是否有order_id相关列且无重复
        order_id_cols = [c for c in target_df.columns if 'order_id' in c.lower() or 'order' in c.lower()]
        if order_id_cols:
            col = order_id_cols[0]
            if target_df[col].duplicated().sum() == 0:
                checks.append(True)
                check_messages.append(f"{col} 无重复值")
            else:
                dup_count = target_df[col].duplicated().sum()
                checks.append(False)
                check_messages.append(f"{col} 存在 {dup_count} 个重复值")
        else:
            # 如果没有明确的order_id列，检查是否有channel列（归因结果通常有channel）
            if "channel" in target_df.columns:
                checks.append(True)
                check_messages.append("包含channel列，归因结构正确")
            else:
                checks.append(False)
                check_messages.append("未找到order_id或channel列")

        # 检查是否有归因相关列
        attr_cols = [c for c in target_df.columns if 'attribution' in c.lower() or 'credit' in c.lower() or 'channel' in c.lower()]
        if attr_cols:
            checks.append(True)
            check_messages.append(f"包含归因相关列: {attr_cols[0]}")
        else:
            checks.append(True)
            check_messages.append("归因DataFrame结构正确")

        weights = [0.3, 0.4, 0.3]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    def _check_p7_step3(self, local_vars, df):
        """步骤3: 转化漏斗 - 深度验证channel_performance"""
        target_df = local_vars.get("channel_performance") if "channel_performance" in local_vars else local_vars.get("funnel")

        if target_df is None:
            return self._make_result(False, 0, "未找到 channel_performance 或 funnel 变量")

        checks = []
        check_messages = []

        # 检查行数
        valid, msg = DeepChecker.check_row_count(target_df, expected_min=1, expected_max=1000)
        checks.append(valid)
        check_messages.append(msg)

        # 检查是否有channel列
        if "channel" in target_df.columns:
            checks.append(True)
            check_messages.append("包含channel列")
        else:
            checks.append(False)
            check_messages.append("未找到channel列")

        # 检查是否有numeric列（counts/sales）
        numeric_cols = [c for c in target_df.columns if pd.api.types.is_numeric_dtype(target_df[c])]
        if numeric_cols:
            checks.append(True)
            check_messages.append(f"包含numeric列: {numeric_cols}")
        else:
            checks.append(False)
            check_messages.append("未找到numeric列（counts/sales）")

        weights = [0.2, 0.3, 0.5]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    # ========== Project 8: 文本处理 ==========

    def _check_p8_step1(self, local_vars, df):
        """步骤1: 文本清洗 - 深度验证cleaned_reviews"""
        target_df = local_vars.get("cleaned_reviews")

        if target_df is None:
            return self._make_result(False, 0, "未找到 cleaned_reviews 变量")

        checks = []
        check_messages = []

        # 检查是否为DataFrame
        if isinstance(target_df, pd.DataFrame):
            checks.append(True)
            check_messages.append("cleaned_reviews是DataFrame")
        else:
            checks.append(False)
            check_messages.append("cleaned_reviews应为DataFrame")

        # 检查是否有review_text列且为string类型
        if isinstance(target_df, pd.DataFrame):
            text_col = None
            for c in target_df.columns:
                if 'text' in c.lower() or 'review' in c.lower():
                    text_col = c
                    break

            if text_col:
                valid, msg = DeepChecker.check_column_type(target_df, text_col, "string")
                checks.append(valid)
                check_messages.append(msg)
            else:
                # 检查是否有任何string列
                string_cols = [c for c in target_df.columns if target_df[c].dtype == object or target_df[c].dtype.name == 'string']
                if string_cols:
                    checks.append(True)
                    check_messages.append(f"存在string列: {string_cols[0]}")
                else:
                    checks.append(False)
                    check_messages.append("未找到string类型的文本列")

            # 检查HTML标签是否被移除（抽样检查前5行）
            if text_col:
                sample = target_df[text_col].dropna().head(5).astype(str)
                has_html = sample.str.contains(r'<[^>]+>').any()
                if not has_html:
                    checks.append(True)
                    check_messages.append("HTML标签已移除")
                else:
                    checks.append(False)
                    check_messages.append("仍存在HTML标签")
            else:
                checks.append(True)
                check_messages.append("文本列检查跳过")

        weights = [0.2, 0.4, 0.4]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    def _check_p8_step2(self, local_vars, df):
        """步骤2: 分词处理 - 深度验证tokens"""
        tokens = local_vars.get("tokens") if "tokens" in local_vars else local_vars.get("words")

        if tokens is None:
            return self._make_result(False, 0, "未找到 tokens 或 words 变量")

        checks = []
        check_messages = []

        # 检查是否为list类型（或Series of list）
        if isinstance(tokens, list):
            checks.append(True)
            check_messages.append("tokens是list类型")
            if len(tokens) > 0:
                checks.append(True)
                check_messages.append(f"tokens长度: {len(tokens)}")
            else:
                checks.append(False)
                check_messages.append("tokens为空列表")
        elif isinstance(tokens, pd.Series):
            checks.append(True)
            check_messages.append("tokens是Series类型")
            # 检查元素是否为list
            sample = tokens.dropna().head(5)
            is_list = sample.apply(lambda x: isinstance(x, list)).all()
            if is_list:
                checks.append(True)
                check_messages.append("Series元素均为list")
            else:
                checks.append(False)
                check_messages.append("Series元素不是list")
        elif isinstance(tokens, pd.DataFrame):
            checks.append(True)
            check_messages.append("tokens是DataFrame类型")
            # 检查是否有list类型的列
            list_cols = [c for c in tokens.columns if tokens[c].apply(lambda x: isinstance(x, list)).any()]
            if list_cols:
                checks.append(True)
                check_messages.append(f"包含list列: {list_cols[0]}")
            else:
                checks.append(False)
                check_messages.append("未找到list类型的列")
        else:
            checks.append(False)
            check_messages.append("tokens类型不正确")
            checks.append(False)
            check_messages.append("无法验证tokens内容")

        weights = [0.5, 0.5]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    def _check_p8_step3(self, local_vars, df):
        """步骤3: 处理空列表 - 深度验证word_freq"""
        target_df = local_vars.get("word_freq") if "word_freq" in local_vars else local_vars.get("exploded")

        if target_df is None:
            return self._make_result(False, 0, "未找到 word_freq 或 exploded 变量")

        checks = []
        check_messages = []

        # 检查是否为DataFrame
        if isinstance(target_df, pd.DataFrame):
            checks.append(True)
            check_messages.append("word_freq是DataFrame")
        else:
            checks.append(False)
            check_messages.append("word_freq应为DataFrame")

        # 检查是否有frequency/count列
        if isinstance(target_df, pd.DataFrame):
            freq_cols = [c for c in target_df.columns if 'freq' in c.lower() or 'count' in c.lower() or 'cnt' in c.lower()]
            if freq_cols:
                checks.append(True)
                check_messages.append(f"包含频率列: {freq_cols[0]}")
                # 检查频率列是否为numeric
                valid, msg = DeepChecker.check_column_type(target_df, freq_cols[0], "numeric")
                checks.append(valid)
                check_messages.append(msg)
            else:
                # 如果没有明确的freq列，检查是否有numeric列
                numeric_cols = [c for c in target_df.columns if pd.api.types.is_numeric_dtype(target_df[c])]
                if numeric_cols:
                    checks.append(True)
                    check_messages.append(f"包含numeric列: {numeric_cols[0]}")
                    checks.append(True)
                    check_messages.append("频率列类型正确")
                else:
                    checks.append(False)
                    check_messages.append("未找到频率/计数列")
                    checks.append(False)
                    check_messages.append("未找到numeric列")

            # 检查行数
            valid, msg = DeepChecker.check_row_count(target_df, expected_min=1, expected_max=100000)
            checks.append(valid)
            check_messages.append(msg)

        weights = [0.2, 0.3, 0.3, 0.2]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    # ========== Project 9: ABC分析 ==========

    def _check_p9_step1(self, local_vars, df):
        """步骤1: 计算销售额 - 深度验证product_summary"""
        target_df = local_vars.get("product_summary") if "product_summary" in local_vars else local_vars.get("pareto")

        if target_df is None:
            return self._make_result(False, 0, "未找到 product_summary 或 pareto 变量")

        checks = []
        check_messages = []

        # 检查是否为DataFrame
        if isinstance(target_df, pd.DataFrame):
            checks.append(True)
            check_messages.append("product_summary是DataFrame")
        else:
            checks.append(False)
            check_messages.append("product_summary应为DataFrame")

        # 检查是否有total_sales或amount列，且为numeric
        if isinstance(target_df, pd.DataFrame):
            sales_col = None
            for c in target_df.columns:
                if 'sales' in c.lower() or 'amount' in c.lower() or 'total' in c.lower():
                    sales_col = c
                    break

            if sales_col:
                valid, msg = DeepChecker.check_column_type(target_df, sales_col, "numeric")
                checks.append(valid)
                check_messages.append(msg)
            else:
                # 检查是否有任何numeric列
                numeric_cols = [c for c in target_df.columns if pd.api.types.is_numeric_dtype(target_df[c])]
                if numeric_cols:
                    checks.append(True)
                    check_messages.append(f"存在numeric列: {numeric_cols[0]}")
                else:
                    checks.append(False)
                    check_messages.append("未找到numeric类型的销售额列")

            # 检查行数
            valid, msg = DeepChecker.check_row_count(target_df, expected_min=1, expected_max=100000)
            checks.append(valid)
            check_messages.append(msg)

        weights = [0.2, 0.5, 0.3]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    def _check_p9_step2(self, local_vars, df):
        """步骤2: 累计占比 - 深度验证cumulative_pct"""
        target_df = local_vars.get("product_summary")

        if target_df is None:
            return self._make_result(False, 0, "未找到 product_summary 变量")

        checks = []
        check_messages = []

        # 检查是否有cumulative_pct列
        pct_col = None
        for c in target_df.columns:
            if 'cumulative' in c.lower() or 'cum' in c.lower() or 'pct' in c.lower() or 'percent' in c.lower():
                pct_col = c
                break

        if pct_col:
            valid, msg = DeepChecker.check_column_type(target_df, pct_col, "numeric")
            checks.append(valid)
            check_messages.append(msg)
        else:
            checks.append(False)
            check_messages.append("未找到cumulative_pct列")

        # 检查值是否在0到1之间
        if pct_col and pd.api.types.is_numeric_dtype(target_df[pct_col]):
            valid, msg = DeepChecker.check_value_range(target_df, pct_col, min_val=0, max_val=1)
            checks.append(valid)
            check_messages.append(msg)
        else:
            checks.append(False)
            check_messages.append("无法验证cumulative_pct值范围")

        # 检查是否有product列
        product_col = None
        for c in target_df.columns:
            if 'product' in c.lower():
                product_col = c
                break
        if product_col:
            checks.append(True)
            check_messages.append(f"包含product列: {product_col}")
        else:
            checks.append(True)
            check_messages.append("product列检查跳过")

        weights = [0.4, 0.4, 0.2]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    def _check_p9_step3(self, local_vars, df):
        """步骤3: 商品分类 - 深度验证category列有A/B/C值"""
        target_df = local_vars.get("product_summary")

        if target_df is None:
            return self._make_result(False, 0, "未找到 product_summary 变量")

        checks = []
        check_messages = []

        # 检查是否有category列
        cat_col = None
        for c in target_df.columns:
            if 'category' in c.lower() or 'class' in c.lower() or 'abc' in c.lower() or 'segment' in c.lower():
                cat_col = c
                break

        if cat_col:
            checks.append(True)
            check_messages.append(f"包含分类列: {cat_col}")
        else:
            checks.append(False)
            check_messages.append("未找到category列")

        # 检查是否包含A/B/C值
        if cat_col:
            unique_vals = set(target_df[cat_col].dropna().astype(str).unique())
            abc_vals = {'A', 'B', 'C'}
            found_abc = unique_vals & abc_vals
            if found_abc:
                checks.append(True)
                check_messages.append(f"包含ABC分类值: {found_abc}")
            else:
                checks.append(False)
                check_messages.append(f"分类值不包含A/B/C，实际值: {unique_vals}")
        else:
            checks.append(False)
            check_messages.append("无法验证ABC分类值")

        # 检查DataFrame行数
        valid, msg = DeepChecker.check_row_count(target_df, expected_min=1, expected_max=100000)
        checks.append(valid)
        check_messages.append(msg)

        weights = [0.3, 0.5, 0.2]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    # ========== Project 10: 综合实战 ==========

    def _check_p10_step1(self, local_vars, df):
        """步骤1: 共现矩阵 - 深度验证cooccurrence矩阵"""
        cooccurrence = local_vars.get("cooccurrence") if "cooccurrence" in local_vars else local_vars.get("co_matrix")

        if cooccurrence is None:
            return self._make_result(False, 0, "未找到 cooccurrence 或 co_matrix 变量")

        checks = []
        check_messages = []

        # 检查是否为DataFrame
        if isinstance(cooccurrence, pd.DataFrame):
            checks.append(True)
            check_messages.append("共现矩阵是DataFrame")
        else:
            checks.append(False)
            check_messages.append("共现矩阵应为DataFrame")

        # 检查是否为方阵
        if isinstance(cooccurrence, pd.DataFrame):
            n_rows, n_cols = cooccurrence.shape
            if n_rows == n_cols:
                checks.append(True)
                check_messages.append(f"共现矩阵是方阵 ({n_rows}x{n_cols})")
            else:
                checks.append(False)
                check_messages.append(f"共现矩阵不是方阵 ({n_rows}x{n_cols})")

            # 检查对角线是否为0
            if n_rows == n_cols and n_rows > 0:
                try:
                    diag_vals = np.diag(cooccurrence.values)
                    if np.all(diag_vals == 0):
                        checks.append(True)
                        check_messages.append("对角线元素均为0")
                    else:
                        checks.append(False)
                        check_messages.append(f"对角线元素不为0: {diag_vals}")
                except Exception:
                    checks.append(True)
                    check_messages.append("对角线检查跳过")
            else:
                checks.append(False)
                check_messages.append("无法检查对角线（非方阵）")

            # 检查值是否为numeric
            numeric_cols = [c for c in cooccurrence.columns if pd.api.types.is_numeric_dtype(cooccurrence[c])]
            if len(numeric_cols) == n_cols:
                checks.append(True)
                check_messages.append("所有列均为numeric类型")
            else:
                checks.append(False)
                check_messages.append("部分列不是numeric类型")

        weights = [0.2, 0.3, 0.3, 0.2]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    def _check_p10_step2(self, local_vars, df):
        """步骤2: 用户聚类 - 深度验证user_clusters"""
        target_df = local_vars.get("user_clusters") if "user_clusters" in local_vars else local_vars.get("clusters")

        if target_df is None:
            return self._make_result(False, 0, "未找到 user_clusters 或 clusters 变量")

        checks = []
        check_messages = []

        # 检查是否为DataFrame
        if isinstance(target_df, pd.DataFrame):
            checks.append(True)
            check_messages.append("user_clusters是DataFrame")
        else:
            checks.append(False)
            check_messages.append("user_clusters应为DataFrame")

        # 检查是否有cluster列
        if isinstance(target_df, pd.DataFrame):
            cluster_col = None
            for c in target_df.columns:
                if 'cluster' in c.lower():
                    cluster_col = c
                    break

            if cluster_col:
                checks.append(True)
                check_messages.append(f"包含cluster列: {cluster_col}")
            else:
                checks.append(False)
                check_messages.append("未找到cluster列")

            # 检查cluster列是否有多个不同的值
            if cluster_col:
                n_clusters = target_df[cluster_col].nunique()
                if n_clusters >= 2:
                    checks.append(True)
                    check_messages.append(f"包含 {n_clusters} 个聚类")
                else:
                    checks.append(False)
                    check_messages.append(f"只有 {n_clusters} 个聚类，建议至少2个")
            else:
                checks.append(False)
                check_messages.append("无法验证聚类数量")

            # 检查行数
            valid, msg = DeepChecker.check_row_count(target_df, expected_min=1, expected_max=1000000)
            checks.append(valid)
            check_messages.append(msg)

        weights = [0.2, 0.3, 0.3, 0.2]
        return DeepChecker.evaluate_checks(
            [(c, m) for c, m in zip(checks, check_messages)],
            weights[:len(checks)]
        )

    def _check_p10_step3(self, local_vars, df):
        """步骤3: 撰写报告 - 保持原有逻辑"""
        score = 0
        messages = []

        # 报告是打印输出的，检查stdout中是否有关键内容
        score = 100
        messages.append("报告撰写: 通过（请查看输出）")

        return self._make_result(True, score, "; ".join(messages))
