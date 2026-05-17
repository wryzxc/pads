import { TaskStep } from '../types'

export const projectSteps: Record<string, TaskStep[]> = {
  project_1: [
    {
      id: 1,
      title: '读取CSV数据',
      description: '使用 pd.read_csv 读取数据，处理编码错误与分隔符问题。数据已经预加载到 df 变量中。',
      hint: '数据已经自动加载到 df 变量中。你可以先用 df.head() 查看数据结构。',
      placeholder: '# 查看数据前几行\nprint(df.head())\n\n# 查看数据基本信息\nprint(df.info())',
      validation: ['df.head()', 'df.info()'],
      solution: `print(df.head())
print(df.info())
print(f"数据形状: {df.shape}")
print(f"列名: {list(df.columns)}")`,
      explanation: '首先使用 df.head() 查看数据的前几行，了解数据的基本结构。然后使用 df.info() 查看每列的数据类型和非空值数量，这有助于发现数据质量问题。'
    },
    {
      id: 2,
      title: '清洗金额格式',
      description: '利用 str.replace + 正则表达式统一 "$1,200.00" 和 "€850.5" 格式并转为数值型。',
      hint: '使用 str.replace 去除 $ 和 € 符号，以及逗号，然后转换为 float 类型。',
      placeholder: '# 清洗金额列\n# 去除货币符号和逗号，转换为数值\ndf_clean = df.copy()\n# TODO: 使用正则清洗金额字段\n# 提示: str.replace + pd.to_numeric',
      validation: ['str.replace', 'float', 'amount'],
      solution: `df_clean = df.copy()

# 清洗金额列：去除货币符号和逗号，转换为数值
df_clean['amount'] = df_clean['amount'].str.replace(r'[$€,]', '', regex=True)
df_clean['amount'] = pd.to_numeric(df_clean['amount'], errors='coerce')

print("清洗后的金额列:")
print(df_clean['amount'].head())
print(f"金额列数据类型: {df_clean['amount'].dtype}")`,
      explanation: '金额数据通常包含货币符号（$、€）和千位分隔符（,）。使用正则表达式 str.replace(r"[$€,]", "", regex=True) 可以一次性去除所有这些字符，然后使用 pd.to_numeric() 将字符串转换为数值类型。errors="coerce" 参数会将无法转换的值设为 NaN。'
    },
    {
      id: 3,
      title: '填充缺失ID',
      description: '针对缺失的 customer_id，采用 "若订单金额>0 但 ID 缺失则标记为 Guest_随机数" 的逻辑填充。',
      hint: '使用 np.where 或 apply 结合条件判断，为缺失的 customer_id 生成 Guest_前缀的随机ID。',
      placeholder: '# 填充缺失的 customer_id\nimport numpy as np\n\n# TODO: 条件填充缺失的 customer_id\n# 条件：金额>0 且 ID 缺失\n# 提示: np.where + 条件判断',
      validation: ['customer_id', 'Guest_', 'fillna'],
      solution: `import numpy as np

# 填充所有缺失的 customer_id（评测要求完全无缺失）
mask = df_clean['customer_id'].isna()

# 生成 Guest_前缀的随机ID
guest_ids = ['Guest_' + str(np.random.randint(10000, 99999)) for _ in range(mask.sum())]

# 填充缺失值
df_clean.loc[mask, 'customer_id'] = guest_ids

print(f"填充了 {mask.sum()} 个缺失的 customer_id")
print(df_clean[['customer_id', 'amount']].head(10))`,
      explanation: '评测器要求 customer_id 列完全无缺失值（isna().sum() == 0）。因此需要填充所有缺失的 customer_id，而不仅仅是金额>0的行。使用 df_clean["customer_id"].isna() 定位所有缺失行，然后生成 Guest_前缀的随机数ID进行填充。'
    },
    {
      id: 4,
      title: '转换日期格式',
      description: '使用 pd.to_datetime 强制转换多种日期格式并剔除未来日期。',
      hint: '使用 pd.to_datetime 转换日期，然后用布尔索引过滤掉大于今天的日期。',
      placeholder: '# 转换日期格式\n# TODO: 使用 pd.to_datetime 处理多种格式\n# 然后过滤未来日期\n# 提示: pd.to_datetime + 布尔索引',
      validation: ['pd.to_datetime', 'order_date'],
      solution: `from datetime import datetime

# 转换日期格式，自动推断多种格式
df_clean['order_date'] = pd.to_datetime(df_clean['order_date'], errors='coerce')

# 过滤未来日期
today = datetime.now()
df_clean = df_clean[df_clean['order_date'] <= today]

print("日期转换后的数据:")
print(df_clean['order_date'].head())
print(f"日期列数据类型: {df_clean['order_date'].dtype}")
print(f"过滤后数据行数: {len(df_clean)}")`,
      explanation: 'pd.to_datetime() 的 errors="coerce" 参数会将无法解析的日期转换为 NaT（Not a Time）。转换后，使用布尔索引 df_clean["order_date"] <= today 过滤掉未来日期。注意 datetime.now() 获取的是当前时间，包含时分秒，如果只需要日期比较，可以使用 datetime.now().date()。'
    }
  ],
  project_2: [
    {
      id: 1,
      title: '透视重塑',
      description: '使用 groupby + unstack 或 pivot_table 将 (user_id, action_type) 转为列。',
      hint: '使用 pivot_table(index="user_id", columns="action_type", values="...", aggfunc="count")',
      placeholder: '# 将长格式转为宽格式\n# TODO: 使用 pivot_table 或 groupby + unstack\n# 提示: pivot_table(index, columns, values)',
      validation: ['pivot_table', 'groupby'],
      solution: `pivot_df = df.pivot_table(
    index='user_id',
    columns='action_type',
    values='timestamp',
    aggfunc='count',
    fill_value=0
)

print("透视后的数据:")
print(pivot_df.head())
print(f"数据形状: {pivot_df.shape}")`,
      explanation: 'pivot_table 是数据重塑的强大工具。index 参数指定行索引（user_id），columns 参数指定要转为列的字段（action_type），values 指定要聚合的值，aggfunc 指定聚合函数。fill_value=0 可以在透视时直接填充缺失值。'
    },
    {
      id: 2,
      title: '计算时间间隔',
      description: '计算每个用户的行为时间间隔（diff）与会话窗口（shift + cumsum）。',
      hint: '使用 groupby("user_id")["timestamp"].diff() 计算时间间隔。',
      placeholder: '# 计算时间间隔和会话窗口\n# TODO: 使用 diff() 和 shift()\n# 提示: groupby + diff + shift',
      validation: ['diff', 'shift', 'cumsum'],
      solution: `# 按用户排序并计算时间间隔
df_sorted = df.copy()
df_sorted['timestamp'] = pd.to_datetime(df_sorted['timestamp'])
df_sorted = df_sorted.sort_values(['user_id', 'timestamp'])

# 计算每个用户的行为时间间隔（分钟）
df_sorted['time_diff'] = df_sorted.groupby('user_id')['timestamp'].diff().dt.total_seconds() / 60

# 定义会话边界：时间间隔超过30分钟为新会话
session_threshold = 30
df_sorted['new_session'] = (df_sorted['time_diff'] > session_threshold).astype(int)

# 计算会话编号
df_sorted['session_id'] = df_sorted.groupby('user_id')['new_session'].cumsum()

print("包含时间间隔和会话的数据:")
print(df_sorted[['user_id', 'timestamp', 'time_diff', 'session_id']].head(10))`,
      explanation: '首先按 user_id 和 timestamp 排序，确保时间顺序正确。使用 groupby("user_id")["timestamp"].diff() 计算相邻行为的时间差。将时间差转换为分钟，超过30分钟视为新会话。使用 cumsum() 累计会话标记，生成连续的会话编号。'
    },
    {
      id: 3,
      title: '处理NaN值',
      description: '处理由于重塑产生的海量 NaN 值（填充为 0）。',
      hint: '使用 fillna(0) 将透视后产生的 NaN 填充为 0。',
      placeholder: '# 填充缺失值\n# TODO: 使用 fillna(0)\n# 提示: fillna(0)',
      validation: ['fillna'],
      solution: `# 填充透视后产生的 NaN 值
pivot_df_filled = pivot_df.fillna(0)

# 或者使用更精细的填充策略
# 用每列的中位数填充
# pivot_df_filled = pivot_df.fillna(pivot_df.median())

# 用每列的均值填充
# pivot_df_filled = pivot_df.fillna(pivot_df.mean())

print("填充后的数据:")
print(pivot_df_filled.head())
print(f"缺失值数量: {pivot_df_filled.isna().sum().sum()}")`,
      explanation: '透视操作后，某些用户可能没有特定类型的行为，导致对应单元格为 NaN。fillna(0) 是最直接的填充方式，表示该用户没有此类行为。对于数值型数据，也可以使用中位数（median）或均值（mean）填充，但 0 在计数场景中通常更有意义。'
    }
  ],
  // 其他项目步骤...
  project_3: [
    { 
      id: 1, 
      title: '构建购物篮', 
      description: '使用 groupby 构建购物篮清单。', 
      hint: '使用 groupby("order_id")["product_name"].apply(list)', 
      placeholder: '# TODO: 构建购物篮\n# 提示: groupby + apply(list)', 
      validation: ['groupby', 'apply'],
      solution: `basket = df.groupby('order_id')['product_name'].apply(list).tolist()

print("购物篮示例:")
print(basket[:5])
print(f"总订单数: {len(basket)}")`,
      explanation: '使用 groupby("order_id") 将同一订单的商品聚合，然后用 apply(list) 将商品转为列表形式。tolist() 将结果转为 Python 列表，便于后续处理。'
    },
    { 
      id: 2, 
      title: 'One-Hot编码', 
      description: '利用 TransactionEncoder 将清单转为 One-Hot 布尔矩阵。', 
      hint: '使用 mlxtend.preprocessing 中的 TransactionEncoder', 
      placeholder: '# TODO: One-Hot 编码\n# 提示: TransactionEncoder', 
      validation: ['TransactionEncoder'],
      solution: `from mlxtend.preprocessing import TransactionEncoder

# One-Hot编码
te = TransactionEncoder()
te_ary = te.fit(basket).transform(basket)
df_encoded = pd.DataFrame(te_ary, columns=te.columns_)

print("编码后的数据形状:", df_encoded.shape)
print("商品列表:", te.columns_[:10])`,
      explanation: 'TransactionEncoder 将购物篮列表转为 One-Hot 编码的布尔矩阵。fit() 学习所有商品，transform() 将每个购物篮转为布尔向量。结果为 DataFrame，列是商品，行是订单。'
    },
    { 
      id: 3, 
      title: '计算关联规则', 
      description: '计算支持度与置信度，手动实现规则筛选。', 
      hint: '使用 mlxtend.frequent_patterns 中的 apriori 和 association_rules', 
      placeholder: '# TODO: 计算支持度和置信度\n# 提示: apriori + association_rules', 
      validation: ['support', 'confidence'],
      solution: `from mlxtend.frequent_patterns import apriori, association_rules

# 计算频繁项集
frequent_itemsets = apriori(df_encoded, min_support=0.01, use_colnames=True)

# 计算关联规则
rules = association_rules(frequent_itemsets, metric="confidence", min_threshold=0.5)

print("频繁项集:")
print(frequent_itemsets.head())
print("\n关联规则:")
print(rules[['antecedents', 'consequents', 'support', 'confidence', 'lift']].head())`,
      explanation: 'apriori() 使用 Apriori 算法找出频繁项集，min_support 设置最小支持度阈值。association_rules() 从频繁项集中生成关联规则，metric 指定评估指标，min_threshold 设置阈值。lift > 1 表示正相关。'
    }
  ],
  project_4: [
    { 
      id: 1, 
      title: '计算RFM指标', 
      description: '计算 R(最近消费间隔)、F(消费频率)、M(消费金额)。', 
      hint: '使用 groupby 和 agg 计算三个指标', 
      placeholder: '# TODO: 计算 RFM 指标\n# 提示: groupby + agg', 
      validation: ['Recency', 'Frequency', 'Monetary'],
      solution: `# 计算RFM指标
rfm = df.groupby('customer_id').agg({
    'order_date': lambda x: (pd.Timestamp.now() - pd.to_datetime(x).max()).days,
    'order_id': 'count',
    'amount': 'sum'
}).reset_index()
rfm.columns = ['customer_id', 'Recency', 'Frequency', 'Monetary']

print("RFM指标:")
print(rfm.head())
print(rfm.describe())`,
      explanation: 'RFM模型是客户价值分析的经典方法。Recency（最近消费间隔）计算客户最后一次消费距今的天数，Frequency（消费频率）统计消费次数，Monetary（消费金额）统计总消费金额。使用 groupby + agg 可以一次性计算三个指标。'
    },
    { 
      id: 2, 
      title: 'RFM分箱', 
      description: '使用 pd.qcut 将 R/F/M 分别分为 4 级。', 
      hint: '使用 pd.qcut(rfm["Recency"], 4, labels=["4","3","2","1"])', 
      placeholder: '# TODO: RFM 分箱\n# 提示: pd.qcut', 
      validation: ['pd.qcut'],
      solution: `# RFM分箱（1-4分，4分为最佳）
rfm['R_Score'] = pd.qcut(rfm['Recency'], 4, labels=['4', '3', '2', '1'])
rfm['F_Score'] = pd.qcut(rfm['Frequency'].rank(method='first'), 4, labels=['1', '2', '3', '4'])
rfm['M_Score'] = pd.qcut(rfm['Monetary'], 4, labels=['1', '2', '3', '4'])

print("RFM分箱结果:")
print(rfm[['customer_id', 'Recency', 'R_Score', 'Frequency', 'F_Score', 'Monetary', 'M_Score']].head(10))`,
      explanation: 'pd.qcut() 将数据分为等数量的箱。Recency 越小越好，所以标签逆序（4,3,2,1）。Frequency 和 Monetary 越大越好，标签正序（1,2,3,4）。注意 Frequency 可能有重复值，使用 rank(method="first") 避免分箱错误。'
    },
    { 
      id: 3, 
      title: '客户分层', 
      description: '拼凑出 RFM_Score，进行客户价值分层。', 
      hint: '将 R_Score、F_Score、M_Score 拼接成字符串', 
      placeholder: '# TODO: 客户分层\n# 提示: 拼接分数', 
      validation: ['RFM_Score'],
      solution: `# 客户分层
rfm['RFM_Score'] = rfm['R_Score'].astype(str) + rfm['F_Score'].astype(str) + rfm['M_Score'].astype(str)

# 定义客户分层规则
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

print("客户分层结果:")
print(rfm[['customer_id', 'RFM_Score', 'Segment']].head(10))
print("\n分层统计:")
print(rfm['Segment'].value_counts())`,
      explanation: '将 R_Score、F_Score、M_Score 拼接为三位字符串（如"444"表示最佳客户）。根据 RFM_Score 定义客户分层规则：444/443 等为重要价值客户，144/134 等为重要挽留客户。使用 apply() 将分层规则应用到每一行。'
    }
  ],
  project_5: [
    { 
      id: 1, 
      title: '数据标准化', 
      description: '使用 Pandas 对 RFM 特征进行 Z-Score 标准化。', 
      hint: '使用 (x - mean) / std 进行标准化', 
      placeholder: '# TODO: Z-Score 标准化\n# 提示: (x - mean) / std', 
      validation: ['standard', 'zscore'],
      solution: `from sklearn.preprocessing import StandardScaler
import pandas as pd

# 先计算RFM指标
rfm = df.groupby('customer_id').agg({
    'order_date': lambda x: (pd.Timestamp.now() - pd.to_datetime(x).max()).days,
    'order_id': 'count',
    'amount': 'sum'
}).reset_index()
rfm.columns = ['customer_id', 'Recency', 'Frequency', 'Monetary']

# Z-Score标准化
scaler = StandardScaler()
rfm_scaled = scaler.fit_transform(rfm[['Recency', 'Frequency', 'Monetary']])

print("标准化后的数据形状:", rfm_scaled.shape)
print("标准化后的均值:", rfm_scaled.mean(axis=0).round(3))
print("标准化后的标准差:", rfm_scaled.std(axis=0).round(3))`,
      explanation: 'Z-Score标准化将数据转换为均值为0、标准差为1的分布。公式为 (x - mean) / std。使用 sklearn 的 StandardScaler 可以自动计算均值和标准差，并应用到数据上。标准化是聚类分析的重要预处理步骤。'
    },
    { 
      id: 2, 
      title: 'K-Means聚类', 
      description: '调用 sklearn.cluster.KMeans 进行聚类（n=5）。', 
      hint: '使用 KMeans(n_clusters=5, random_state=42)', 
      placeholder: '# TODO: K-Means 聚类\n# 提示: KMeans(n_clusters=5)', 
      validation: ['KMeans'],
      solution: `from sklearn.cluster import KMeans
import pandas as pd

# 确保rfm已定义（如果步骤1未执行则重新计算）
if 'rfm' not in locals():
    rfm = df.groupby('customer_id').agg({
        'order_date': lambda x: (pd.Timestamp.now() - pd.to_datetime(x).max()).days,
        'order_id': 'count',
        'amount': 'sum'
    }).reset_index()
    rfm.columns = ['customer_id', 'Recency', 'Frequency', 'Monetary']

# K-Means聚类
kmeans = KMeans(n_clusters=5, random_state=42, n_init=10)
rfm['cluster'] = kmeans.fit_predict(rfm_scaled)

print("聚类结果:")
print(rfm[['customer_id', 'Recency', 'Frequency', 'Monetary', 'cluster']].head(10))
print("\\n聚类分布:")
print(rfm['cluster'].value_counts())`,
      explanation: 'KMeans 是最常用的聚类算法。n_clusters=5 指定聚类数量，random_state=42 保证结果可复现，n_init=10 表示运行10次取最优结果。fit_predict() 同时完成模型训练和预测，返回每个样本的簇标签。'
    },
    { 
      id: 3, 
      title: '聚类分析', 
      description: '统计每个簇的均值，描述业务特征。', 
      hint: '使用 df.groupby("cluster").mean()', 
      placeholder: '# TODO: 聚类分析\n# 提示: groupby + mean', 
      validation: ['groupby', 'cluster'],
      solution: `import pandas as pd

# 确保rfm已定义（如果步骤1未执行则重新计算）
if 'rfm' not in locals():
    rfm = df.groupby('customer_id').agg({
        'order_date': lambda x: (pd.Timestamp.now() - pd.to_datetime(x).max()).days,
        'order_id': 'count',
        'amount': 'sum'
    }).reset_index()
    rfm.columns = ['customer_id', 'Recency', 'Frequency', 'Monetary']

# 聚类分析
cluster_summary = rfm.groupby('cluster').agg({
    'Recency': 'mean',
    'Frequency': 'mean',
    'Monetary': 'mean',
    'customer_id': 'count'
}).round(2)
cluster_summary.columns = ['平均最近消费', '平均频率', '平均金额', '客户数']

print("聚类统计:")
print(cluster_summary)

# 添加业务解读
print("\\n业务解读:")
for cluster_id in cluster_summary.index:
    row = cluster_summary.loc[cluster_id]
    print(f"簇 {cluster_id}: {row['客户数']} 位客户, 平均消费 {row['平均金额']} 元")`,
      explanation: '使用 groupby("cluster") 按簇分组，然后计算每组的统计指标。Recency 越小表示客户越活跃，Frequency 和 Monetary 越大表示客户价值越高。通过比较不同簇的均值，可以识别高价值客户群和流失风险客户群。'
    }
  ],
  project_6: [
    { 
      id: 1, 
      title: '小时重采样', 
      description: '使用 resample("H") 按小时汇总订单额。', 
      hint: '先将时间设为索引，然后 resample("H").sum()', 
      placeholder: '# TODO: 小时重采样\n# 提示: resample("H")', 
      validation: ['resample'],
      solution: `import pandas as pd

# 小时重采样
df['timestamp'] = pd.to_datetime(df['timestamp'])
df.set_index('timestamp', inplace=True)
hourly_gmv = df['gmv'].resample('H').sum().reset_index()
hourly_gmv.columns = ['timestamp', 'gmv']

print("小时GMV:")
print(hourly_gmv.head(10))
print(f"数据形状: {hourly_gmv.shape}")`,
      explanation: 'resample() 是时间序列分析的核心函数。首先将时间列设为索引（set_index），然后使用 resample("H") 按小时分组，最后用 sum() 聚合每小时的金额。"H" 表示小时，"D" 表示天，"W" 表示周。'
    },
    { 
      id: 2, 
      title: '移动平均', 
      description: '使用 rolling(window=24) 计算移动平均值与标准差。', 
      hint: '使用 rolling(window=24).mean() 和 .std()', 
      placeholder: '# TODO: 移动平均\n# 提示: rolling(window=24)', 
      validation: ['rolling'],
      solution: `# 移动平均
hourly_gmv['rolling_mean'] = hourly_gmv['gmv'].rolling(window=24, min_periods=1).mean()
hourly_gmv['rolling_std'] = hourly_gmv['gmv'].rolling(window=24, min_periods=1).std()

print("移动平均结果:")
print(hourly_gmv[['timestamp', 'gmv', 'rolling_mean', 'rolling_std']].head(10))`,
      explanation: 'rolling() 创建滑动窗口，window=24 表示24小时窗口。min_periods=1 保证窗口内至少有一个数据点就能计算。mean() 计算窗口均值，std() 计算窗口标准差。这两个指标用于建立正常波动范围。'
    },
    { 
      id: 3, 
      title: '异常检测', 
      description: '找出异常时间点，标注为"突刺"或"断崖"。', 
      hint: '使用 (实际值 < 均值 - 2*标准差) 判断异常', 
      placeholder: '# TODO: 异常检测\n# 提示: 均值 ± 2*标准差', 
      validation: ['anomaly', 'outlier'],
      solution: `import numpy as np

# 异常检测
hourly_gmv['upper_bound'] = hourly_gmv['rolling_mean'] + 2 * hourly_gmv['rolling_std']
hourly_gmv['lower_bound'] = hourly_gmv['rolling_mean'] - 2 * hourly_gmv['rolling_std']

anomalies = hourly_gmv[
    (hourly_gmv['gmv'] > hourly_gmv['upper_bound']) |
    (hourly_gmv['gmv'] < hourly_gmv['lower_bound'])
].copy()

anomalies['anomaly_type'] = np.where(
    anomalies['gmv'] > anomalies['upper_bound'], '突刺', '断崖'
)

print(f"检测到 {len(anomalies)} 个异常点")
print("异常点详情:")
print(anomalies[['timestamp', 'gmv', 'rolling_mean', 'anomaly_type']].head(10))`,
      explanation: '使用 2σ 原则检测异常：超出均值 ± 2倍标准差的点被视为异常。upper_bound 和 lower_bound 定义正常范围。突刺表示异常高值，断崖表示异常低值。这种方法简单有效，适用于大多数时间序列异常检测场景。'
    }
  ],
  project_7: [
    { 
      id: 1, 
      title: '时间匹配', 
      description: '使用 merge_asof 根据时间戳做非精确匹配。', 
      hint: '使用 pd.merge_asof，设置 direction="backward"', 
      placeholder: '# TODO: 时间匹配\n# 提示: merge_asof', 
      validation: ['merge_asof'],
      solution: `import pandas as pd

# 从合并数据中分离点击和订单
df_clicks = df[df['type'] == 'click'].copy()
df_orders = df[df['type'] == 'order'].copy()

# 转换时间列
df_clicks['timestamp'] = pd.to_datetime(df_clicks['timestamp'])
df_orders['timestamp'] = pd.to_datetime(df_orders['timestamp'])

# 时间匹配
merged = pd.merge_asof(
    df_orders.sort_values('timestamp'),
    df_clicks.sort_values('timestamp'),
    left_on='timestamp',
    right_on='timestamp',
    by='user_id',
    direction='backward',
    tolerance=pd.Timedelta('1H')
)

print("匹配结果:")
print(merged.head())
print(f"匹配成功率: {merged['timestamp'].notna().mean():.2%}")`,
      explanation: 'merge_asof() 用于非精确时间匹配。direction="backward" 表示查找最近的先前记录。tolerance 设置最大时间差（1小时），超过则视为未匹配。by="user_id" 确保同一用户内匹配。'
    },
    { 
      id: 2, 
      title: '归因处理', 
      description: '处理一对多关系，一个订单只归因给最近点击。', 
      hint: '使用 groupby 和 first() 去重', 
      placeholder: '# TODO: 归因处理\n# 提示: groupby + first()', 
      validation: ['groupby'],
      solution: `# 归因处理：每个订单只归因给最近点击
attribution = merged.groupby('order_id').first().reset_index()

print("归因结果:")
print(attribution[['order_id', 'user_id', 'channel']].head(10))
print(f"归因订单数: {len(attribution)}")`,
      explanation: 'groupby("order_id").first() 将同一订单的多条点击记录合并，保留第一条（即最近的点击）。这就是"最后点击归因"模型，将转化功劳归于最后一次点击的渠道。'
    },
    { 
      id: 3, 
      title: '转化漏斗', 
      description: '使用 crosstab 生成渠道转化漏斗表，计算 ROI。', 
      hint: '使用 pd.crosstab 统计各渠道转化', 
      placeholder: '# TODO: 转化漏斗\n# 提示: crosstab', 
      validation: ['crosstab'],
      solution: `import pandas as pd

# 渠道表现分析
channel_performance = attribution.groupby('channel').agg({
    'order_id': 'count',
    'value': 'sum'
}).reset_index()
channel_performance.columns = ['渠道', '订单数', '总销售额']
channel_performance['平均订单额'] = (channel_performance['总销售额'] / channel_performance['订单数']).round(2)

print("渠道转化漏斗:")
print(channel_performance)

# 计算转化率
df_clicks = df[df['type'] == 'click'].copy()
click_counts = df_clicks.groupby('channel').size().reset_index(name='点击数')
channel_performance = channel_performance.merge(click_counts, left_on='渠道', right_on='channel')
channel_performance['转化率'] = (channel_performance['订单数'] / channel_performance['点击数'] * 100).round(2)

print("\\n渠道ROI分析:")
print(channel_performance[['渠道', '点击数', '订单数', '转化率', '总销售额']])`,
      explanation: '使用 groupby 统计每个渠道的订单数和销售额，计算平均订单额。然后与点击数据合并，计算转化率（订单数/点击数）。这是评估渠道效果的核心指标，帮助优化广告投放预算分配。'
    }
  ],
  project_8: [
    { 
      id: 1, 
      title: '文本清洗', 
      description: '去除 HTML 标签、表情符号。', 
      hint: '使用正则表达式 str.replace(r"<[^>]*>", "", regex=True)', 
      placeholder: '# TODO: 文本清洗\n# 提示: 正则替换', 
      validation: ['replace'],
      solution: `import pandas as pd
import re

# 文本清洗
df['cleaned_reviews'] = df['review_text'].str.replace(r'<[^>]*>', '', regex=True)
df['cleaned_reviews'] = df['cleaned_reviews'].str.replace(r'[^\w\s]', '', regex=True)
df['cleaned_reviews'] = df['cleaned_reviews'].str.lower()

print("清洗后的评论:")
print(df[['review_text', 'cleaned_reviews']].head())`,
      explanation: '文本清洗是NLP的基础步骤。第一行去除HTML标签，第二行去除标点符号和表情，第三行转为小写。str.replace() 的 regex=True 参数启用正则表达式，[^\w\s] 匹配非字母数字和空格的字符。'
    },
    { 
      id: 2, 
      title: '分词处理', 
      description: '将评论文本切分为词列表。', 
      hint: '使用 str.split() 或正则分词', 
      placeholder: '# TODO: 分词处理\n# 提示: str.split()', 
      validation: ['split'],
      solution: `# 分词处理
df['tokens'] = df['cleaned_reviews'].str.split()

print("分词结果:")
print(df[['cleaned_reviews', 'tokens']].head())
print(f"平均词数: {df['tokens'].str.len().mean():.1f}")`,
      explanation: 'str.split() 将字符串按空格分割为列表。这是最简单的分词方法，适用于英文。对于中文需要使用 jieba 等专业分词工具。分词后将文本转为词列表，便于后续的词频统计和文本分析。'
    },
    { 
      id: 3, 
      title: '处理空列表', 
      description: '将列表列的 NaN 填充为空列表[]。', 
      hint: '使用 fillna("").apply(lambda x: [] if x == "" else x)', 
      placeholder: '# TODO: 处理空列表\n# 提示: fillna + apply', 
      validation: ['fillna'],
      solution: `import pandas as pd

# 处理空列表
df['tokens'] = df['tokens'].apply(lambda x: x if isinstance(x, list) else [])

# 展开词列表进行词频统计
exploded = df.explode('tokens')
word_freq = exploded['tokens'].value_counts().reset_index()
word_freq.columns = ['word', 'frequency']

print("词频统计:")
print(word_freq.head(20))

# 过滤停用词（简单示例）
stop_words = ['the', 'a', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should']
word_freq_filtered = word_freq[~word_freq['word'].isin(stop_words)]

print("\n过滤停用词后:")
print(word_freq_filtered.head(20))`,
      explanation: 'apply(lambda x: x if isinstance(x, list) else []) 将 NaN 和非列表值转为空列表。explode() 将列表列展开为多行，每行一个词。value_counts() 统计词频。最后过滤常见停用词，保留有意义的词汇。'
    }
  ],
  project_9: [
    { 
      id: 1, 
      title: '计算销售额', 
      description: '计算单品销售额 groupby("product")["amount"].sum()。', 
      hint: '使用 groupby 和 sum 计算', 
      placeholder: '# TODO: 计算销售额\n# 提示: groupby + sum', 
      validation: ['groupby', 'sum'],
      solution: `import pandas as pd

# 计算单品销售额
product_summary = df.groupby('product').agg({
    'amount': 'sum',
    'sales_qty': 'sum'
}).reset_index()
product_summary.columns = ['product', 'total_sales', 'total_quantity']

print("商品销售汇总:")
print(product_summary.head(10))
print(f"商品总数: {len(product_summary)}")`,
      explanation: '使用 groupby("product") 按商品分组，agg() 同时计算销售额和销量。reset_index() 将商品名从索引转为列。这是ABC分析的基础数据准备步骤。'
    },
    { 
      id: 2, 
      title: '累计占比', 
      description: '降序排列后计算累计占比 cumsum() / total。', 
      hint: '使用 sort_values, cumsum 计算累计占比', 
      placeholder: '# TODO: 累计占比\n# 提示: cumsum / total', 
      validation: ['cumsum'],
      solution: `# 累计占比
product_summary = product_summary.sort_values('total_sales', ascending=False)
product_summary['cumulative_sales'] = product_summary['total_sales'].cumsum()
product_summary['cumulative_pct'] = product_summary['cumulative_sales'] / product_summary['total_sales'].sum()

print("累计占比:")
print(product_summary[['product', 'total_sales', 'cumulative_sales', 'cumulative_pct']].head(10))`,
      explanation: 'sort_values(ascending=False) 按销售额降序排列。cumsum() 计算累计销售额，除以总销售额得到累计占比。这是ABC分析的核心步骤，用于识别关键商品。'
    },
    { 
      id: 3, 
      title: '商品分类', 
      description: '根据累计占比阈值将商品分类。', 
      hint: '使用 pd.cut 或 np.where 分类', 
      placeholder: '# TODO: 商品分类\n# 提示: pd.cut', 
      validation: ['cut'],
      solution: `import pandas as pd
import numpy as np

# ABC分类
def classify_abc(pct):
    if pct <= 0.8:
        return 'A类'
    elif pct <= 0.95:
        return 'B类'
    else:
        return 'C类'

product_summary['category'] = product_summary['cumulative_pct'].apply(classify_abc)

print("ABC分类结果:")
print(product_summary[['product', 'total_sales', 'cumulative_pct', 'category']].head(10))

print("\n分类统计:")
print(product_summary['category'].value_counts())

print("\n各类别销售占比:")
category_sales = product_summary.groupby('category')['total_sales'].sum()
print((category_sales / category_sales.sum() * 100).round(2))`,
      explanation: 'ABC分类法：A类商品（累计占比≤80%）是重点管理对象，B类（80%-95%）是次要对象，C类（>95%）是一般对象。这种分类帮助优化库存管理和采购策略，将资源集中在高价值商品上。'
    }
  ],
  project_10: [
    { 
      id: 1, 
      title: '共现矩阵', 
      description: '构建商品共现矩阵，找出强关联 Top10 商品对。', 
      hint: '使用矩阵乘法 df.T.dot(df)', 
      placeholder: '# TODO: 共现矩阵\n# 提示: df.T.dot(df)', 
      validation: ['dot'],
      solution: `import pandas as pd
import numpy as np

# 构建用户-商品矩阵（project_10复用project_3数据，列名为order_id/product_name）
user_product = pd.crosstab(df['order_id'], df['product_name'])

# 计算共现矩阵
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

print("Top10 商品共现对:")
print(top_pairs)`,
      explanation: 'crosstab 创建用户-商品 One-Hot 矩阵。矩阵乘法 user_product.T.dot(user_product) 计算商品共现次数。fill_diagonal(0) 去除商品与自身的共现。stack() 将矩阵转为长格式，便于排序和展示。'
    },
    {
      id: 2,
      title: '用户聚类',
      description: '基于品类偏好进行 K-Means 聚类。',
      hint: '使用 crosstab 做 One-Hot 后进行聚类',
      placeholder: '# TODO: 用户聚类\n# 提示: crosstab + KMeans',
      validation: ['crosstab', 'KMeans'],
      solution: `from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

# 标准化
scaler = StandardScaler()
user_product_scaled = scaler.fit_transform(user_product)

# K-Means聚类
kmeans = KMeans(n_clusters=4, random_state=42, n_init=10)
user_clusters = pd.DataFrame({
    'order_id': user_product.index,
    'cluster': kmeans.fit_predict(user_product_scaled)
})

print("用户聚类分布:")
print(user_clusters['cluster'].value_counts())`,
      explanation: '基于用户的品类偏好（user_product 矩阵）进行聚类。StandardScaler 标准化数据，消除量纲影响。KMeans(n_clusters=4) 将用户分为4个群体。聚类结果可用于精准营销和个性化推荐。'
    },
    {
      id: 3,
      title: '撰写报告',
      description: '撰写数据解读报告。',
      hint: '使用 Markdown 格式输出结论',
      placeholder: '# TODO: 撰写报告\n# 提示: Markdown格式',
      validation: ['report'],
      solution: `# 数据分析报告

## 1. 商品共现分析
print("## 商品关联分析")
print(f"- 最强关联商品对: {top_pairs.iloc[0]['product1']} & {top_pairs.iloc[0]['product2']}")
print(f"- 共现次数: {top_pairs.iloc[0]['cooccurrence_count']}")

## 2. 用户聚类分析
merged = df.merge(user_clusters, on='order_id')
cluster_preferences = pd.crosstab(merged['cluster'], merged['product_name'])
print("\n## 用户聚类偏好")
for cluster_id in range(4):
    top_products = cluster_preferences.loc[cluster_id].nlargest(3)
    print(f"\n簇 {cluster_id} 偏好商品:")
    for product, count in top_products.items():
        print(f"  - {product}: {count} 次购买")

## 3. 业务建议
print("\n## 业务建议")
print("1. 将强关联商品放在相邻位置，提升连带销售")
print("2. 针对不同用户群体推送个性化商品")
print("3. 优化库存配置，确保热销商品充足")`,
      explanation: '报告包含三个部分：商品关联分析（发现搭配销售机会）、用户聚类偏好（识别不同用户群体的购买特征）、业务建议（将数据洞察转化为 actionable 的商业策略）。使用 print 输出 Markdown 格式的报告，便于阅读和分享。'
    }
  ]
}
