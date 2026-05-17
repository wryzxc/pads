"""
深度数据验证工具测试
"""

import pytest
import pandas as pd
import numpy as np
from datetime import datetime, timedelta

from evaluator.deep_checker import DeepChecker


class TestDeepChecker:
    """测试 DeepChecker"""

    @pytest.fixture
    def sample_df(self):
        return pd.DataFrame({
            'amount': [100.0, 200.5, 300.0, None],
            'customer_id': ['U001', 'U002', None, 'U004'],
            'order_date': pd.to_datetime(['2023-01-01', '2024-06-15', '2023-03-20', '2022-12-01']),
            'category': ['A', 'B', 'A', 'C']
        })

    def test_check_column_exists(self, sample_df):
        assert DeepChecker.check_column_exists(sample_df, 'amount') is True
        assert DeepChecker.check_column_exists(sample_df, 'missing') is False

    def test_check_column_type_numeric(self, sample_df):
        passed, msg = DeepChecker.check_column_type(sample_df, 'amount', 'numeric')
        assert passed is True
        assert 'numeric' in msg

    def test_check_column_type_datetime(self, sample_df):
        passed, msg = DeepChecker.check_column_type(sample_df, 'order_date', 'datetime')
        assert passed is True
        assert 'datetime' in msg

    def test_check_column_type_missing_column(self, sample_df):
        passed, msg = DeepChecker.check_column_type(sample_df, 'missing', 'numeric')
        assert passed is False
        assert '不存在' in msg

    def test_check_no_missing_with_missing(self, sample_df):
        passed, msg = DeepChecker.check_no_missing(sample_df, 'amount')
        assert passed is False
        assert '1 个缺失值' in msg

    def test_check_no_missing_no_missing(self, sample_df):
        passed, msg = DeepChecker.check_no_missing(sample_df, 'category')
        assert passed is True
        assert '无缺失值' in msg

    def test_check_value_range(self, sample_df):
        passed, msg = DeepChecker.check_value_range(sample_df, 'amount', min_val=0, max_val=500)
        assert passed is True

    def test_check_value_range_out_of_range(self, sample_df):
        passed, msg = DeepChecker.check_value_range(sample_df, 'amount', min_val=0, max_val=250)
        assert passed is False
        assert '最大值' in msg

    def test_check_no_future_dates(self, sample_df):
        passed, msg = DeepChecker.check_no_future_dates(sample_df, 'order_date')
        assert passed is True
        assert '无未来日期' in msg

    def test_check_no_future_dates_with_future(self):
        df = pd.DataFrame({
            'date': pd.to_datetime(['2023-01-01', '2099-01-01'])
        })
        passed, msg = DeepChecker.check_no_future_dates(df, 'date')
        assert passed is False
        assert '1 个未来日期' in msg

    def test_check_row_count(self):
        df = pd.DataFrame({'a': range(100)})
        passed, msg = DeepChecker.check_row_count(df, expected_min=50, expected_max=150)
        assert passed is True

    def test_check_unique_values(self, sample_df):
        passed, msg = DeepChecker.check_unique_values(sample_df, 'category', expected_min=2, expected_max=5)
        assert passed is True
        assert '3' in msg

    def test_evaluate_checks_all_pass(self):
        checks = [(True, '检查1'), (True, '检查2')]
        result = DeepChecker.evaluate_checks(checks)
        assert result['success'] is True
        assert result['score'] == 100.0

    def test_evaluate_checks_some_fail(self):
        checks = [(True, '检查1'), (False, '检查2'), (True, '检查3')]
        result = DeepChecker.evaluate_checks(checks, weights=[0.3, 0.4, 0.3])
        assert result['success'] is True  # 60% >= 60
        assert result['score'] == 60.0

    def test_evaluate_checks_all_fail(self):
        checks = [(False, '检查1'), (False, '检查2')]
        result = DeepChecker.evaluate_checks(checks)
        assert result['success'] is False
        assert result['score'] == 0.0

    def test_dataframe_similarity_match(self):
        df1 = pd.DataFrame({'a': [1.0, 2.0, 3.0], 'b': [4, 5, 6]})
        df2 = pd.DataFrame({'a': [1.0, 2.0, 3.0], 'b': [4, 5, 6]})
        passed, msg = DeepChecker.check_dataframe_similarity(df1, df2)
        assert passed is True

    def test_dataframe_similarity_mismatch(self):
        df1 = pd.DataFrame({'a': [1.0, 2.0, 3.0]})
        df2 = pd.DataFrame({'a': [1.0, 2.5, 3.0]})
        passed, msg = DeepChecker.check_dataframe_similarity(df1, df2)
        assert passed is False
