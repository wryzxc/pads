import pandas as pd
import numpy as np
import io
import sys
from contextlib import redirect_stdout, redirect_stderr
import traceback

from code_executor import CodeExecutor
from step_evaluator import StepEvaluator

class Evaluator:
    def __init__(self):
        self.code_executor = CodeExecutor()
        self.step_evaluator = StepEvaluator()

    def evaluate(self, project_id: str, code: str, seed: int = None, step_id: int = None):
        """
        评测代码

        Args:
            project_id: 项目ID
            code: 用户代码
            seed: 随机种子
            step_id: 步骤ID（如果提供，进行步骤级评测；否则进行项目级评测）
        """
        from data_generator.generator import DataGenerator

        generator = DataGenerator()
        data_result = generator.generate(project_id, seed)

        df = pd.DataFrame(data_result["data"])

        # 准备数据
        data = data_result["data"]
        columns = list(data[0].keys()) if data else []

        # 使用 CodeExecutor 执行代码
        exec_result = self.code_executor.execute(
            code=code,
            data=data,
            columns=columns,
            project_id=project_id
        )

        if exec_result.error:
            return {
                "success": False,
                "score": 0.0,
                "message": f"执行错误: {exec_result.error.split(chr(10))[0]}",
                "details": {
                    "traceback": exec_result.error,
                    "stdout": exec_result.stdout,
                    "stderr": exec_result.stderr
                }
            }

        # 如果提供了 step_id，进行步骤级评测
        if step_id is not None:
            result = self.step_evaluator.evaluate_step(
                project_id=project_id,
                step_id=step_id,
                local_vars=exec_result.local_vars,
                original_df=df
            )
        else:
            # 否则进行项目级评测（向后兼容）
            result = self._check_project_criteria(project_id, exec_result.local_vars, df)

        if "details" not in result or result["details"] is None:
            result["details"] = {}

        result["details"]["stdout"] = exec_result.stdout
        result["details"]["stderr"] = exec_result.stderr

        return result
    
    def _check_project_criteria(self, project_id: str, local_vars: dict, original_df: pd.DataFrame):
        checks = {
            "project_1": self._check_project_1,
            "project_2": self._check_project_2,
            "project_3": self._check_project_3,
            "project_4": self._check_project_4,
            "project_5": self._check_project_5,
            "project_6": self._check_project_6,
            "project_7": self._check_project_7,
            "project_8": self._check_project_8,
            "project_9": self._check_project_9,
            "project_10": self._check_project_10,
        }
        
        if project_id in checks:
            return checks[project_id](local_vars, original_df)
        
        return {
            "success": False,
            "score": 0.0,
            "message": "未知的项目ID"
        }
    
    def _check_project_1(self, local_vars, df):
        score = 0.0
        messages = []
        
        if "df_clean" in local_vars:
            cleaned = local_vars["df_clean"]
            
            if "amount" in cleaned.columns and pd.api.types.is_numeric_dtype(cleaned["amount"]):
                score += 25
                messages.append("金额转换为数值型: 通过")
            else:
                messages.append("金额转换为数值型: 失败")
            
            if "customer_id" in cleaned.columns and cleaned["customer_id"].isna().sum() == 0:
                score += 25
                messages.append("customer_id 填充: 通过")
            else:
                messages.append("customer_id 填充: 失败")
            
            if "order_date" in cleaned.columns and pd.api.types.is_datetime64_any_dtype(cleaned["order_date"]):
                score += 25
                messages.append("日期转换: 通过")
            else:
                messages.append("日期转换: 失败")
            
            future_dates = cleaned["order_date"] > pd.Timestamp.now() if "order_date" in cleaned.columns else []
            if not any(future_dates):
                score += 25
                messages.append("未来日期剔除: 通过")
            else:
                messages.append("未来日期剔除: 失败")
        else:
            messages.append("未找到 df_clean 变量")
        
        return {
            "success": score >= 75,
            "score": score,
            "message": "; ".join(messages)
        }
    
    def _check_project_2(self, local_vars, df):
        score = 0.0
        messages = []
        
        if "pivot_df" in local_vars or "user_features" in local_vars:
            result_df = local_vars.get("pivot_df") or local_vars.get("user_features")
            
            if result_df is not None and len(result_df.columns) > 3:
                score += 40
                messages.append("透视重塑: 通过")
            else:
                messages.append("透视重塑: 失败")
            
            if result_df is not None and result_df.isna().sum().sum() == 0:
                score += 30
                messages.append("NaN 填充: 通过")
            else:
                messages.append("NaN 填充: 失败")
            
            if "session_df" in local_vars or "time_diff" in local_vars:
                score += 30
                messages.append("会话窗口计算: 通过")
            else:
                messages.append("会话窗口计算: 失败")
        else:
            messages.append("未找到结果变量")
        
        return {
            "success": score >= 70,
            "score": score,
            "message": "; ".join(messages)
        }
    
    def _check_project_3(self, local_vars, df):
        score = 0.0
        messages = []
        
        if "rules" in local_vars or "association_rules" in local_vars:
            rules = local_vars.get("rules") or local_vars.get("association_rules")
            if rules is not None and len(rules) > 0:
                score += 50
                messages.append("关联规则生成: 通过")
            else:
                messages.append("关联规则生成: 失败")
        
        if "basket" in local_vars or "baskets" in local_vars:
            score += 25
            messages.append("购物篮构建: 通过")
        else:
            messages.append("购物篮构建: 失败")
        
        if "support" in local_vars or "confidence" in local_vars:
            score += 25
            messages.append("支持度/置信度计算: 通过")
        else:
            messages.append("支持度/置信度计算: 失败")
        
        return {
            "success": score >= 70,
            "score": score,
            "message": "; ".join(messages)
        }
    
    def _check_project_4(self, local_vars, df):
        score = 0.0
        messages = []
        
        if "rfm" in local_vars or "rfm_df" in local_vars:
            rfm = local_vars.get("rfm") or local_vars.get("rfm_df")
            
            required_cols = ["Recency", "Frequency", "Monetary"]
            if all(col in rfm.columns for col in required_cols):
                score += 40
                messages.append("RFM 指标计算: 通过")
            else:
                messages.append("RFM 指标计算: 失败")
            
            if "RFM_Score" in rfm.columns or "Segment" in rfm.columns:
                score += 30
                messages.append("RFM 分层: 通过")
            else:
                messages.append("RFM 分层: 失败")
            
            if any(pd.api.types.is_categorical_dtype(rfm[col]) for col in rfm.columns if col in ["R_Score", "F_Score", "M_Score"]):
                score += 30
                messages.append("分箱处理: 通过")
            else:
                messages.append("分箱处理: 失败")
        else:
            messages.append("未找到 RFM 结果")
        
        return {
            "success": score >= 70,
            "score": score,
            "message": "; ".join(messages)
        }
    
    def _check_project_5(self, local_vars, df):
        score = 0.0
        messages = []
        
        if "clusters" in local_vars or "df_clustered" in local_vars:
            result = local_vars.get("clusters") or local_vars.get("df_clustered")
            
            if "cluster" in result.columns:
                score += 40
                messages.append("聚类执行: 通过")
            else:
                messages.append("聚类执行: 失败")
            
            n_clusters = result["cluster"].nunique() if "cluster" in result.columns else 0
            if n_clusters >= 3:
                score += 30
                messages.append(f"聚类数量 ({n_clusters}): 通过")
            else:
                messages.append("聚类数量不足: 失败")
            
            if "cluster_summary" in local_vars or result.groupby("cluster").size().min() > 0:
                score += 30
                messages.append("聚类统计: 通过")
            else:
                messages.append("聚类统计: 失败")
        else:
            messages.append("未找到聚类结果")
        
        return {
            "success": score >= 70,
            "score": score,
            "message": "; ".join(messages)
        }
    
    def _check_project_6(self, local_vars, df):
        score = 0.0
        messages = []
        
        if "hourly_gmv" in local_vars or "resampled" in local_vars:
            score += 30
            messages.append("小时重采样: 通过")
        else:
            messages.append("小时重采样: 失败")
        
        if "anomalies" in local_vars or "outliers" in local_vars:
            anomalies = local_vars.get("anomalies") or local_vars.get("outliers")
            if anomalies is not None and len(anomalies) > 0:
                score += 40
                messages.append("异常检测: 通过")
            else:
                messages.append("异常检测: 失败")
        else:
            messages.append("异常检测: 失败")
        
        if "rolling_mean" in local_vars or "moving_avg" in local_vars:
            score += 30
            messages.append("移动平均: 通过")
        else:
            messages.append("移动平均: 失败")
        
        return {
            "success": score >= 70,
            "score": score,
            "message": "; ".join(messages)
        }
    
    def _check_project_7(self, local_vars, df):
        score = 0.0
        messages = []
        
        if "attribution" in local_vars or "merged" in local_vars:
            score += 40
            messages.append("归因匹配: 通过")
        else:
            messages.append("归因匹配: 失败")
        
        if "funnel" in local_vars or "roi" in local_vars:
            score += 30
            messages.append("漏斗/ROI 计算: 通过")
        else:
            messages.append("漏斗/ROI 计算: 失败")
        
        if "crosstab" in local_vars or "channel_performance" in local_vars:
            score += 30
            messages.append("渠道表现分析: 通过")
        else:
            messages.append("渠道表现分析: 失败")
        
        return {
            "success": score >= 70,
            "score": score,
            "message": "; ".join(messages)
        }
    
    def _check_project_8(self, local_vars, df):
        score = 0.0
        messages = []
        
        if "cleaned_reviews" in local_vars or "tokens" in local_vars:
            score += 40
            messages.append("文本清洗: 通过")
        else:
            messages.append("文本清洗: 失败")
        
        if "words" in local_vars or "tokenized" in local_vars:
            score += 30
            messages.append("分词处理: 通过")
        else:
            messages.append("分词处理: 失败")
        
        if "exploded" in local_vars or "word_freq" in local_vars:
            score += 30
            messages.append("展开/词频: 通过")
        else:
            messages.append("展开/词频: 失败")
        
        return {
            "success": score >= 70,
            "score": score,
            "message": "; ".join(messages)
        }
    
    def _check_project_9(self, local_vars, df):
        score = 0.0
        messages = []
        
        if "product_summary" in local_vars or "pareto" in local_vars:
            score += 30
            messages.append("商品汇总: 通过")
        else:
            messages.append("商品汇总: 失败")
        
        if "cumulative_pct" in local_vars or "cumsum" in str(local_vars):
            score += 35
            messages.append("累计占比: 通过")
        else:
            messages.append("累计占比: 失败")
        
        if "category" in local_vars or "tier" in local_vars:
            score += 35
            messages.append("商品分类: 通过")
        else:
            messages.append("商品分类: 失败")
        
        return {
            "success": score >= 70,
            "score": score,
            "message": "; ".join(messages)
        }
    
    def _check_project_10(self, local_vars, df):
        score = 0.0
        messages = []
        
        if "cooccurrence" in local_vars or "co_matrix" in local_vars:
            score += 35
            messages.append("共现矩阵: 通过")
        else:
            messages.append("共现矩阵: 失败")
        
        if "user_clusters" in local_vars or "clusters" in local_vars:
            score += 35
            messages.append("用户聚类: 通过")
        else:
            messages.append("用户聚类: 失败")
        
        if "recommendations" in local_vars or "report" in local_vars:
            score += 30
            messages.append("推荐报告: 通过")
        else:
            messages.append("推荐报告: 失败")
        
        return {
            "success": score >= 70,
            "score": score,
            "message": "; ".join(messages)
        }