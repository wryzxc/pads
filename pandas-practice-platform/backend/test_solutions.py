# -*- coding: utf-8 -*-
"""
测试所有项目参考答案是否能正确运行
"""
import pandas as pd
import numpy as np
import io
import sys
import os
from contextlib import redirect_stdout, redirect_stderr

# 设置环境变量避免编码问题
os.environ['PYTHONIOENCODING'] = 'utf-8'

from data_generator.generator import DataGenerator
from code_executor import CodeExecutor

# 所有项目的参考答案（从前端代码中提取）
project_solutions = {
    "project_1": '''import numpy as np
from datetime import datetime

# 步骤1: 查看数据
print(df.head())
print(df.info())
print(f"数据形状: {df.shape}")
print(f"列名: {list(df.columns)}")

# 步骤2: 清洗金额格式
df_clean = df.copy()
df_clean['amount'] = df_clean['amount'].str.replace(r'[$€,]', '', regex=True)
df_clean['amount'] = pd.to_numeric(df_clean['amount'], errors='coerce')

# 步骤3: 填充缺失ID（评测要求完全无缺失）
mask = df_clean['customer_id'].isna()
guest_ids = ['Guest_' + str(np.random.randint(10000, 99999)) for _ in range(mask.sum())]
df_clean.loc[mask, 'customer_id'] = guest_ids

# 步骤4: 转换日期格式并过滤未来日期
df_clean['order_date'] = pd.to_datetime(df_clean['order_date'], errors='coerce')
df_clean = df_clean[df_clean['order_date'] <= pd.Timestamp.now()]

print("\\n清洗完成后的数据:")
print(df_clean.head())
print(df_clean.dtypes)
''',
    "project_2": '''import numpy as np

# 步骤1: 透视重塑
pivot_df = df.pivot_table(
    index='user_id',
    columns='action_type',
    values='timestamp',
    aggfunc='count',
    fill_value=0
)

# 步骤2: 计算时间间隔和会话窗口
df_sorted = df.copy()
df_sorted['timestamp'] = pd.to_datetime(df_sorted['timestamp'])
df_sorted = df_sorted.sort_values(['user_id', 'timestamp'])
df_sorted['time_diff'] = df_sorted.groupby('user_id')['timestamp'].diff().dt.total_seconds() / 60
df_sorted['new_session'] = (df_sorted['time_diff'] > 30).astype(int)
df_sorted['session_id'] = df_sorted.groupby('user_id')['new_session'].cumsum()

# 步骤3: 处理NaN值
pivot_df_filled = pivot_df.fillna(0)

print("透视后的数据:")
print(pivot_df_filled.head())
print(f"缺失值数量: {pivot_df_filled.isna().sum().sum()}")
''',
    "project_3": '''from mlxtend.preprocessing import TransactionEncoder
from mlxtend.frequent_patterns import apriori, association_rules

# 步骤1: 构建购物篮
basket = df.groupby('order_id')['product_name'].apply(list).tolist()

# 步骤2: One-Hot编码
te = TransactionEncoder()
te_ary = te.fit(basket).transform(basket)
df_encoded = pd.DataFrame(te_ary, columns=te.columns_)

# 步骤3: 计算关联规则
frequent_itemsets = apriori(df_encoded, min_support=0.01, use_colnames=True)
rules = association_rules(frequent_itemsets, metric="confidence", min_threshold=0.5)

print("频繁项集:")
print(frequent_itemsets.head())
print("\\n关联规则:")
print(rules[['antecedents', 'consequents', 'support', 'confidence', 'lift']].head())
''',
    "project_4": '''import pandas as pd
import numpy as np

# 步骤1: 计算RFM指标
rfm = df.groupby('customer_id').agg({
    'order_date': lambda x: (pd.Timestamp.now() - pd.to_datetime(x).max()).days,
    'order_id': 'count',
    'amount': 'sum'
}).reset_index()
rfm.columns = ['customer_id', 'Recency', 'Frequency', 'Monetary']

# 步骤2: RFM分箱
rfm['R_Score'] = pd.qcut(rfm['Recency'], 4, labels=['4', '3', '2', '1'])
rfm['F_Score'] = pd.qcut(rfm['Frequency'].rank(method='first'), 4, labels=['1', '2', '3', '4'])
rfm['M_Score'] = pd.qcut(rfm['Monetary'], 4, labels=['1', '2', '3', '4'])

# 步骤3: 客户分层
rfm['RFM_Score'] = rfm['R_Score'].astype(str) + rfm['F_Score'].astype(str) + rfm['M_Score'].astype(str)

# 定义客户分层
def segment_customer(score):
    if score in ['444', '443', '434', '344']:
        return '重要价值客户'
    elif score in ['334', '333', '343', '433']:
        return '重要发展客户'
    elif score in ['244', '234', '243', '324']:
        return '重要保持客户'
    elif score in ['144', '134', '143', '124']:
        return '重要挽留客户'
    else:
        return '一般客户'

rfm['Segment'] = rfm['RFM_Score'].apply(segment_customer)

print("RFM分析结果:")
print(rfm.head(10))
print("\\n客户分层统计:")
print(rfm['Segment'].value_counts())
''',
    "project_5": '''from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
import numpy as np
import pandas as pd

# 步骤1: 计算RFM指标（project_5需要独立计算RFM）
rfm = df.groupby('customer_id').agg({
    'order_date': lambda x: (pd.Timestamp.now() - pd.to_datetime(x).max()).days,
    'order_id': 'count',
    'amount': 'sum'
}).reset_index()
rfm.columns = ['customer_id', 'Recency', 'Frequency', 'Monetary']

# 步骤2: 数据标准化
scaler = StandardScaler()
rfm_scaled = scaler.fit_transform(rfm[['Recency', 'Frequency', 'Monetary']])

# 步骤3: K-Means聚类
kmeans = KMeans(n_clusters=5, random_state=42, n_init=10)
rfm['cluster'] = kmeans.fit_predict(rfm_scaled)

# 步骤4: 聚类分析
cluster_summary = rfm.groupby('cluster').agg({
    'Recency': 'mean',
    'Frequency': 'mean',
    'Monetary': 'mean',
    'customer_id': 'count'
}).round(2)
cluster_summary.columns = ['平均最近消费', '平均频率', '平均金额', '客户数']

print("聚类结果:")
print(rfm[['customer_id', 'Recency', 'Frequency', 'Monetary', 'cluster']].head(10))
print("\\n聚类统计:")
print(cluster_summary)
''',
    "project_6": '''import pandas as pd
import numpy as np

# 步骤1: 小时重采样
df['timestamp'] = pd.to_datetime(df['timestamp'])
df.set_index('timestamp', inplace=True)
hourly_gmv = df['gmv'].resample('H').sum().reset_index()
hourly_gmv.columns = ['timestamp', 'gmv']

# 步骤2: 移动平均
hourly_gmv['rolling_mean'] = hourly_gmv['gmv'].rolling(window=24, min_periods=1).mean()
hourly_gmv['rolling_std'] = hourly_gmv['gmv'].rolling(window=24, min_periods=1).std()

# 步骤3: 异常检测
hourly_gmv['upper_bound'] = hourly_gmv['rolling_mean'] + 2 * hourly_gmv['rolling_std']
hourly_gmv['lower_bound'] = hourly_gmv['rolling_mean'] - 2 * hourly_gmv['rolling_std']

anomalies = hourly_gmv[
    (hourly_gmv['gmv'] > hourly_gmv['upper_bound']) |
    (hourly_gmv['gmv'] < hourly_gmv['lower_bound'])
].copy()

anomalies['anomaly_type'] = np.where(
    anomalies['gmv'] > anomalies['upper_bound'], '突刺', '断崖'
)

print("小时GMV:")
print(hourly_gmv.head())
print("\\n异常检测:")
print(anomalies[['timestamp', 'gmv', 'rolling_mean', 'anomaly_type']])
''',
    "project_7": '''import pandas as pd
import numpy as np

# 步骤1: 从合并数据中分离点击和订单，只保留需要的列
df_clicks = df[df['type'] == 'click'][['user_id', 'channel', 'timestamp', 'value']].copy()
df_orders = df[df['type'] == 'order'][['user_id', 'order_id', 'timestamp', 'value']].copy()

# 转换时间列
df_clicks['timestamp'] = pd.to_datetime(df_clicks['timestamp'])
df_orders['timestamp'] = pd.to_datetime(df_orders['timestamp'])

# 步骤2: 时间匹配
merged = pd.merge_asof(
    df_orders.sort_values('timestamp'),
    df_clicks.sort_values('timestamp'),
    left_on='timestamp',
    right_on='timestamp',
    by='user_id',
    direction='backward',
    tolerance=pd.Timedelta('1H')
)

# 步骤3: 归因处理
attribution = merged.groupby('order_id').first().reset_index()

# 步骤4: 转化漏斗
channel_performance = attribution.groupby('channel').agg({
    'order_id': 'count',
    'value_x': 'sum'
}).reset_index()
channel_performance.columns = ['channel', '订单数', '总销售额']
channel_performance['平均订单额'] = (channel_performance['总销售额'] / channel_performance['订单数']).round(2)

print("归因结果:")
print(attribution.head())
print("\\n渠道表现:")
print(channel_performance)
''',
    "project_8": '''import pandas as pd
import numpy as np
import re

# 步骤1: 文本清洗
df['cleaned_reviews'] = df['review_text'].str.replace(r'<[^>]*>', '', regex=True)
df['cleaned_reviews'] = df['cleaned_reviews'].str.replace(r'[^\w\s]', '', regex=True)
df['cleaned_reviews'] = df['cleaned_reviews'].str.lower()

# 步骤2: 分词处理
df['tokens'] = df['cleaned_reviews'].str.split()

# 步骤3: 处理空列表
df['tokens'] = df['tokens'].apply(lambda x: x if isinstance(x, list) else [])

# 展开词列表
exploded = df.explode('tokens')
word_freq = exploded['tokens'].value_counts().reset_index()
word_freq.columns = ['word', 'frequency']

print("清洗后的评论:")
print(df[['review_text', 'cleaned_reviews', 'tokens']].head())
print("\\n词频统计:")
print(word_freq.head(20))
''',
    "project_9": '''import pandas as pd
import numpy as np

# 步骤1: 计算销售额
product_summary = df.groupby('product').agg({
    'amount': 'sum',
    'sales_qty': 'sum'
}).reset_index()
product_summary.columns = ['product', 'total_sales', 'total_quantity']

# 步骤2: 累计占比
product_summary = product_summary.sort_values('total_sales', ascending=False)
product_summary['cumulative_sales'] = product_summary['total_sales'].cumsum()
product_summary['cumulative_pct'] = product_summary['cumulative_sales'] / product_summary['total_sales'].sum()

# 步骤3: 商品分类
def classify_abc(pct):
    if pct <= 0.8:
        return 'A类'
    elif pct <= 0.95:
        return 'B类'
    else:
        return 'C类'

product_summary['category'] = product_summary['cumulative_pct'].apply(classify_abc)

print("商品销售汇总:")
print(product_summary.head(10))
print("\\nABC分类统计:")
print(product_summary['category'].value_counts())
''',
    "project_10": '''import pandas as pd
import numpy as np
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

# 步骤1: 共现矩阵（project_10复用project_3数据，列名为order_id/product_name）
user_product = pd.crosstab(df['order_id'], df['product_name'])
cooccurrence = user_product.T.dot(user_product)
np.fill_diagonal(cooccurrence.values, 0)

# 找出强关联商品对
# 使用 melt 替代 stack().reset_index() 避免 pandas 版本兼容性问题
cooccurrence.index.name = 'product1'
cooccurrence_pairs = cooccurrence.reset_index().melt(
    id_vars='product1', var_name='product2', value_name='cooccurrence_count'
)
cooccurrence_pairs = cooccurrence_pairs[cooccurrence_pairs['cooccurrence_count'] > 0]
top_pairs = cooccurrence_pairs.sort_values('cooccurrence_count', ascending=False).head(10)

# 步骤2: 用户聚类（使用order_id作为用户标识）
scaler = StandardScaler()
user_product_scaled = scaler.fit_transform(user_product)
kmeans = KMeans(n_clusters=4, random_state=42, n_init=10)
user_clusters = pd.DataFrame({
    'order_id': user_product.index,
    'cluster': kmeans.fit_predict(user_product_scaled)
})

# 步骤3: 聚类偏好分析
# 将聚类结果与原始数据合并，然后统计每个聚类的商品偏好
merged = df.merge(user_clusters, on='order_id')
cluster_preferences = pd.crosstab(merged['cluster'], merged['product_name'])

print("Top10 商品共现对:")
print(top_pairs)
print("\\n用户聚类分布:")
print(user_clusters['cluster'].value_counts())
print("\\n聚类商品偏好:")
print(cluster_preferences)
''',
}

def test_solution(project_id, solution_code):
    """测试单个项目的参考答案"""
    print(f"\n{'='*60}")
    print(f"Testing project: {project_id}")
    print(f"{'='*60}")

    generator = DataGenerator()
    data_result = generator.generate(project_id, seed=42)

    executor = CodeExecutor()
    exec_result = executor.execute(
        code=solution_code,
        data=data_result["data"],
        columns=data_result["columns"],
        project_id=project_id
    )

    if exec_result.error:
        print(f"[FAIL] Execution error:")
        print(exec_result.error)
        return False
    else:
        print(f"[PASS] Execution successful")
        # Avoid encoding issues with emoji in output
        safe_output = exec_result.stdout[:500].encode('ascii', 'ignore').decode('ascii')
        print(f"Output:\n{safe_output}...")
        return True

def main():
    results = {}
    for project_id, solution_code in project_solutions.items():
        success = test_solution(project_id, solution_code)
        results[project_id] = success

    print(f"\n{'='*60}")
    print("Test Results Summary")
    print(f"{'='*60}")
    for project_id, success in results.items():
        status = "[PASS]" if success else "[FAIL]"
        print(f"{project_id}: {status}")

    failed = [k for k, v in results.items() if not v]
    if failed:
        print(f"\n[FAIL] Failed projects: {failed}")
    else:
        print(f"\n[OK] All project solutions passed!")

if __name__ == "__main__":
    main()
