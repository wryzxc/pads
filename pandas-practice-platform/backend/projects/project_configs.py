PROJECTS = [
    {
        "id": "project_1",
        "title": "电商订单脏数据清洗与标准化",
        "category": "基础",
        "description": "原始 CSV 文件来自多个海外仓系统，字段错位、空值逻辑各异、金额单位混乱。",
        "tasks": [
            "使用 pd.read_csv 处理编码错误与分隔符问题",
            "利用 str.replace + 正则表达式统一金额格式并转为数值型",
            "针对缺失的 customer_id，采用逻辑填充",
            "使用 pd.to_datetime 强制转换多种日期格式并剔除未来日期"
        ],
        "skills": ["正则清洗", "缺失值逻辑判断", "数据类型强制转换", "apply/lambda函数"],
        "difficulty": "入门",
        "estimated_time": "30-45分钟"
    },
    {
        "id": "project_2",
        "title": "用户行为日志的透视重塑",
        "category": "基础",
        "description": "用户点击流数据是典型的长格式数据，需要重塑为 AI 训练所需的宽表特征。",
        "tasks": [
            "使用 groupby + unstack 或 pivot_table 将行为转为列",
            "计算每个用户的行为时间间隔与会话窗口",
            "处理由于重塑产生的海量 NaN 值"
        ],
        "skills": ["pivot_table", "shift窗口计算", "会话切割逻辑"],
        "difficulty": "入门",
        "estimated_time": "30-45分钟"
    },
    {
        "id": "project_3",
        "title": "基于 Apriori 算法的购物车关联分析",
        "category": "进阶",
        "description": "业务方想知道买了尿布的人是不是真会买啤酒，用于捆绑销售策略。",
        "tasks": [
            "使用 groupby 构建购物篮清单",
            "利用 TransactionEncoder 将清单转为 One-Hot 布尔矩阵",
            "计算支持度与置信度，手动实现规则筛选"
        ],
        "skills": ["列表聚合", "One-Hot 编码转换", "关联规则指标手写推导"],
        "difficulty": "中级",
        "estimated_time": "45-60分钟"
    },
    {
        "id": "project_4",
        "title": "销售数据的 RFM 客户价值分层",
        "category": "进阶",
        "description": "AI 模型需要标签，RFM 是建立有监督学习标签的前提。",
        "tasks": [
            "计算 R (最近消费间隔)",
            "计算 F (消费频率)",
            "计算 M (消费金额)",
            "使用 pd.qcut 将 R/F/M 分别分为 4 级"
        ],
        "skills": ["datetime时间差计算", "pd.qcut分箱", "多表关联merge"],
        "difficulty": "中级",
        "estimated_time": "45-60分钟"
    },
    {
        "id": "project_5",
        "title": "基于轮廓系数的 K-Means 聚类分析",
        "category": "进阶",
        "description": "RFM 分箱太主观，使用无监督学习聚类客观地将用户分为 5 个群体。",
        "tasks": [
            "使用 Pandas 对 RFM 特征进行 Z-Score 标准化",
            "调用 sklearn.cluster.KMeans 进行聚类",
            "使用 df.groupby('cluster') 统计每个簇的特征"
        ],
        "skills": ["数据标准化", "聚类结果可视化", "分群业务解读"],
        "difficulty": "中级",
        "estimated_time": "45-60分钟"
    },
    {
        "id": "project_6",
        "title": "时间序列异常值检测",
        "category": "进阶",
        "description": "AI 告警系统发现昨日 GMV 暴跌，需快速定位问题。",
        "tasks": [
            "使用 resample('H') 按小时汇总订单额",
            "使用 rolling(window=24) 计算移动平均值与标准差",
            "自定义函数找出异常时间点"
        ],
        "skills": ["时间序列重采样", "rolling移动窗口", "业务波动阈值设定"],
        "difficulty": "中级",
        "estimated_time": "45-60分钟"
    },
    {
        "id": "project_7",
        "title": "多源数据融合下的归因分析",
        "category": "高级",
        "description": "计算广告点击到订单的转化归因（最后一次点击归因模型）。",
        "tasks": [
            "使用 merge_asof 根据时间戳做非精确匹配",
            "处理一对多关系",
            "使用 crosstab 生成渠道转化漏斗表"
        ],
        "skills": ["pd.merge_asof 非等值连接", "漏斗计算"],
        "difficulty": "高级",
        "estimated_time": "60-90分钟"
    },
    {
        "id": "project_8",
        "title": "文本评论情感极性清洗与分词预处理",
        "category": "高级",
        "description": "为 NLP 情感分析模型准备训练数据。",
        "tasks": [
            "去除 HTML 标签、表情符号",
            "将评论文本切分为词列表",
            "处理列表列的 NaN 填充"
        ],
        "skills": ["正则表达式清洗", "explode展开列表", "停用词过滤"],
        "difficulty": "高级",
        "estimated_time": "60-90分钟"
    },
    {
        "id": "project_9",
        "title": "基于帕累托分析的商品贡献度",
        "category": "高级",
        "description": "聚焦前 20% 贡献 80% 流水的商品。",
        "tasks": [
            "计算单品销售额",
            "降序排列后计算累计占比",
            "根据阈值将商品分类"
        ],
        "skills": ["排序", "累计百分比计算", "pd.cut 自定义阈值分箱"],
        "difficulty": "高级",
        "estimated_time": "60-90分钟"
    },
    {
        "id": "project_10",
        "title": "端到端实战 —— 购物篮聚类与个性化推荐报告",
        "category": "实战",
        "description": "整合前面所有技能，输出数据分析报告。",
        "tasks": [
            "构建商品共现矩阵",
            "基于品类偏好进行 K-Means 聚类",
            "撰写数据解读报告"
        ],
        "skills": ["购物车共现矩阵", "品类偏好特征工程", "聚类业务洞察报告"],
        "difficulty": "专家",
        "estimated_time": "90-120分钟"
    }
]