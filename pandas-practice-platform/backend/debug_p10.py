from data_generator.generator import DataGenerator
import pandas as pd
import numpy as np
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

gen = DataGenerator()
data = gen.generate("project_10", seed=42)
df = pd.DataFrame(data["data"])

print("Columns:", df.columns.tolist())
print("\nFirst 5 rows:")
print(df.head())

user_product = pd.crosstab(df['order_id'], df['product_name'])
print("\nuser_product shape:", user_product.shape)

cooccurrence = user_product.T.dot(user_product)
np.fill_diagonal(cooccurrence.values, 0)

scaler = StandardScaler()
user_product_scaled = scaler.fit_transform(user_product)
kmeans = KMeans(n_clusters=4, random_state=42, n_init=10)
user_clusters = pd.DataFrame({
    'order_id': user_product.index,
    'cluster': kmeans.fit_predict(user_product_scaled)
})

print("\nuser_clusters:")
print(user_clusters.head())

# 问题在这里：pd.crosstab 与已有列名冲突
print("\nTrying cluster_preferences...")
try:
    cluster_preferences = pd.crosstab(user_clusters['cluster'], df['product_name'])
    print(cluster_preferences.head())
except Exception as e:
    print(f"Error: {e}")
    # 解决方案：使用不同的列名
    df2 = df.rename(columns={'product_name': 'product'})
    cluster_preferences = pd.crosstab(user_clusters['cluster'], df2['product'])
    print("Fixed:")
    print(cluster_preferences.head())
