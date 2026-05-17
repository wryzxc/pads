"""
测试所有项目(1-10)的所有步骤评测
"""
import requests
import json

BASE_URL = "http://localhost:8001"

# 每个项目的步骤测试代码 - 根据实际数据生成器列名编写
STEP_TESTS = {
    "project_1": {
        1: "df.head()\ndf.info()\nresult = df.head()\nprint(result)",
        2: """import re

def clean_amount(x):
    if pd.isna(x): return None
    x = str(x)
    # 移除货币符号和逗号
    x = re.sub(r'[^\\d.]', '', x)
    return float(x) if x else None

df['amount'] = df['amount'].apply(clean_amount)
df_clean = df
""",
        3: "df['customer_id'] = df['customer_id'].fillna('Guest_001')\ndf_clean = df",
        4: "df['order_date'] = pd.to_datetime(df['order_date'], errors='coerce')\ndf_clean = df",
    },
    "project_2": {
        1: "pivot_df = df.pivot_table(index='user_id', columns='action_type', values='duration_sec', aggfunc='mean', fill_value=0)",
        2: "df_sorted = df.copy()\ndf_sorted['timestamp'] = pd.to_datetime(df_sorted['timestamp'])\ndf_sorted = df_sorted.sort_values(['user_id', 'timestamp'])\ndf_sorted['time_diff'] = df_sorted.groupby('user_id')['timestamp'].diff().dt.total_seconds()\nsession_id = df_sorted.groupby('user_id').cumcount()",
        3: "pivot_df = df.pivot_table(index='user_id', columns='action_type', values='duration_sec', aggfunc='mean', fill_value=0)",
    },
    "project_3": {
        1: "basket = df.groupby('order_id')['product_name'].apply(list).tolist()",
        2: """from mlxtend.preprocessing import TransactionEncoder
import pandas as pd
basket = df.groupby('order_id')['product_name'].apply(list).tolist()
te = TransactionEncoder()
te_ary = te.fit(basket).transform(basket)
df_encoded = pd.DataFrame(te_ary, columns=te.columns_)
""",
        3: """from mlxtend.frequent_patterns import apriori, association_rules
from mlxtend.preprocessing import TransactionEncoder
import pandas as pd
basket = df.groupby('order_id')['product_name'].apply(list).tolist()
te = TransactionEncoder()
te_ary = te.fit(basket).transform(basket)
df_encoded = pd.DataFrame(te_ary, columns=te.columns_)
freq_items = apriori(df_encoded, min_support=0.01, use_colnames=True)
rules = association_rules(freq_items, metric='confidence', min_threshold=0.1)
""",
    },
    "project_4": {
        1: "df['order_date'] = pd.to_datetime(df['order_date'])\nrfm = df.groupby('customer_id').agg({'order_date': 'max', 'order_id': 'nunique', 'amount': 'sum'})\nrfm.columns = ['Recency', 'Frequency', 'Monetary']",
        2: "df['order_date'] = pd.to_datetime(df['order_date'])\nrfm = df.groupby('customer_id').agg({'order_date': 'max', 'order_id': 'nunique', 'amount': 'sum'})\nrfm.columns = ['Recency', 'Frequency', 'Monetary']\nrfm['R_Score'] = pd.qcut(rfm['Recency'].rank(method='first'), 5, labels=[5,4,3,2,1]).astype(int)\nrfm['F_Score'] = pd.qcut(rfm['Frequency'].rank(method='first'), 5, labels=[1,2,3,4,5]).astype(int)\nrfm['M_Score'] = pd.qcut(rfm['Monetary'].rank(method='first'), 5, labels=[1,2,3,4,5]).astype(int)",
        3: "df['order_date'] = pd.to_datetime(df['order_date'])\nrfm = df.groupby('customer_id').agg({'order_date': 'max', 'order_id': 'nunique', 'amount': 'sum'})\nrfm.columns = ['Recency', 'Frequency', 'Monetary']\nrfm['R_Score'] = pd.qcut(rfm['Recency'].rank(method='first'), 5, labels=[5,4,3,2,1]).astype(int)\nrfm['F_Score'] = pd.qcut(rfm['Frequency'].rank(method='first'), 5, labels=[1,2,3,4,5]).astype(int)\nrfm['M_Score'] = pd.qcut(rfm['Monetary'].rank(method='first'), 5, labels=[1,2,3,4,5]).astype(int)\nrfm['RFM_Score'] = rfm['R_Score'].astype(str) + rfm['F_Score'].astype(str) + rfm['M_Score'].astype(str)\nrfm['Segment'] = rfm['RFM_Score'].apply(lambda x: 'Champions' if int(x) >= 444 else 'Others')",
    },
    "project_5": {
        1: """import numpy as np
from sklearn.preprocessing import StandardScaler
scaler = StandardScaler()
rfm_scaled = scaler.fit_transform(df[['amount']])
""",
        2: """from sklearn.cluster import KMeans
clusters = df.copy()
clusters['cluster'] = KMeans(n_clusters=3, random_state=42, n_init=10).fit_predict(df[['amount']])
""",
        3: "cluster_summary = df.groupby('customer_id').agg({'amount': 'mean'})",
    },
    "project_6": {
        1: "df['timestamp'] = pd.to_datetime(df['timestamp'])\nhourly_gmv = df.set_index('timestamp').resample('H')['gmv'].sum().reset_index()",
        2: "df['timestamp'] = pd.to_datetime(df['timestamp'])\nrolling_mean = df.set_index('timestamp')['gmv'].rolling('7D').mean()",
        3: "anomalies = df[df['gmv'] > df['gmv'].quantile(0.99)]",
    },
    "project_7": {
        1: "merged = pd.merge(df_clicks, df_orders, on='user_id', suffixes=('_click', '_order'))",
        2: "attribution = df_orders.groupby('channel').agg({'value': 'sum'}).reset_index()",
        3: "channel_performance = pd.concat([df_clicks, df_orders]).groupby('channel').agg({'value': ['sum', 'count']}).reset_index()",
    },
    "project_8": {
        1: "cleaned_reviews = df.copy()\ncleaned_reviews['review_text'] = df['review_text'].str.replace(r'<[^>]+>', '', regex=True)",
        2: "tokens = df['review_text'].dropna().head(10).apply(lambda x: str(x).split()).tolist()",
        3: "word_freq = df['review_text'].str.split().explode().value_counts().reset_index()\nword_freq.columns = ['word', 'frequency']",
    },
    "project_9": {
        1: "product_summary = df.groupby('product').agg({'amount': 'sum'}).reset_index()\nproduct_summary.columns = ['product', 'total_sales']",
        2: "product_summary = df.groupby('product').agg({'amount': 'sum'}).reset_index()\nproduct_summary.columns = ['product', 'total_sales']\nproduct_summary = product_summary.sort_values('total_sales', ascending=False)\nproduct_summary['cumulative_pct'] = product_summary['total_sales'].cumsum() / product_summary['total_sales'].sum()",
        3: "product_summary = df.groupby('product').agg({'amount': 'sum'}).reset_index()\nproduct_summary.columns = ['product', 'total_sales']\nproduct_summary = product_summary.sort_values('total_sales', ascending=False)\nproduct_summary['cumulative_pct'] = product_summary['total_sales'].cumsum() / product_summary['total_sales'].sum()\nproduct_summary['category'] = product_summary['cumulative_pct'].apply(lambda x: 'A' if x <= 0.8 else ('B' if x <= 0.95 else 'C'))",
    },
    "project_10": {
        1: "cooccurrence = pd.crosstab(df['order_id'], df['product_name'])\n# 转换为方阵格式\nall_products = df['product_name'].unique()\ncooccurrence = pd.DataFrame(0, index=all_products, columns=all_products)\nfor order_id, group in df.groupby('order_id'):\n    products = group['product_name'].unique()\n    for p1 in products:\n        for p2 in products:\n            if p1 != p2:\n                cooccurrence.loc[p1, p2] += 1",
        2: """from sklearn.cluster import KMeans
user_clusters = df.groupby('order_id')['quantity'].sum().reset_index()
user_clusters['cluster'] = KMeans(n_clusters=3, random_state=42, n_init=10).fit_predict(user_clusters[['quantity']])
""",
        3: "print('报告：数据分析完成')",
    },
}


def test_project_steps(project_id):
    """测试单个项目的所有步骤"""
    print(f"\n{'='*60}")
    print(f"测试 {project_id}")
    print(f"{'='*60}")

    # 生成数据
    resp = requests.post(f"{BASE_URL}/api/projects/{project_id}/data")
    if resp.status_code != 200:
        print(f"  [FAIL] 数据生成失败: {resp.status_code} - {resp.text[:200]}")
        return False
    data_resp = resp.json()
    data = data_resp.get("data", [])
    columns = data_resp.get("columns", [])
    print(f"  [PASS] 数据生成成功 ({len(data)} 行, {len(columns)} 列)")
    print(f"       列: {columns}")

    steps = STEP_TESTS.get(project_id, {})
    all_pass = True

    for step_id, code in steps.items():
        # 运行代码
        run_resp = requests.post(f"{BASE_URL}/api/run", json={
            "code": code,
            "project_id": project_id,
            "data": data,
            "columns": columns
        })
        if run_resp.status_code != 200:
            print(f"  [FAIL] 步骤{step_id} 代码执行失败: {run_resp.status_code} - {run_resp.text[:200]}")
            all_pass = False
            continue

        run_data = run_resp.json()
        if run_data.get("error"):
            print(f"  [FAIL] 步骤{step_id} 代码执行错误: {run_data['error'][:120]}")
            all_pass = False
            continue

        # 评测
        eval_resp = requests.post(f"{BASE_URL}/api/evaluate", json={
            "code": code,
            "project_id": project_id,
            "step_id": step_id
        })

        if eval_resp.status_code != 200:
            print(f"  [FAIL] 步骤{step_id} 评测请求失败: {eval_resp.status_code} - {eval_resp.text[:200]}")
            all_pass = False
            continue

        eval_data = eval_resp.json()
        success = eval_data.get("success", False)
        score = eval_data.get("score", 0)
        msg = eval_data.get("message", "")[:100]

        status = "PASS" if success else "FAIL"
        print(f"  [{status}] 步骤{step_id} 分数={score:.1f} | {msg}")

        if not success:
            all_pass = False

    return all_pass


def main():
    print("=== 全项目步骤评测深度验证 ===")

    # 先测试项目列表
    resp = requests.get(f"{BASE_URL}/api/projects")
    if resp.status_code != 200:
        print(f"[FAIL] 无法获取项目列表: {resp.status_code}")
        return

    projects = resp.json().get("projects", [])
    print(f"[PASS] 找到 {len(projects)} 个项目")

    results = {}
    for project_id in STEP_TESTS.keys():
        results[project_id] = test_project_steps(project_id)

    print(f"\n{'='*60}")
    print("总结:")
    print(f"{'='*60}")
    for pid, passed in results.items():
        status = "全部通过" if passed else "有失败"
        print(f"  {pid}: {status}")

    total = len(results)
    passed_count = sum(1 for v in results.values() if v)
    print(f"\n总计: {passed_count}/{total} 个项目全部步骤通过")


if __name__ == "__main__":
    main()
