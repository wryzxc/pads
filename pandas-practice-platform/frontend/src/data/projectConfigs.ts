import { ProjectConfig } from '../types'

export const projectConfigs: Record<string, ProjectConfig> = {
  project_1: {
    difficulty: '入门',
    estimatedTime: '30-45分钟',
    prerequisites: [
      '了解 Python 基础语法',
      '熟悉 Pandas 基本操作（DataFrame、Series）',
      '了解正则表达式基础概念'
    ],
    learningPath: ['数据读取', '金额清洗', 'ID填充', '日期转换'],
    estimatedTimePerStep: ['5-10分钟', '10-15分钟', '5-10分钟', '10-15分钟'],
    commonPitfalls: [
      '忘记处理多种货币符号（$、€、JPY）',
      '使用 str.replace 时未设置 regex=True',
      '填充 customer_id 时未考虑金额>0的条件',
      'pd.to_datetime 未处理 errors 参数导致转换失败'
    ],
    objectives: [
      {
        id: '1',
        text: '掌握 pd.read_csv 处理编码与分隔符错误',
        description: '学习如何使用 pd.read_csv 的各种参数处理不同编码（UTF-8、GBK、Latin-1）和分隔符（逗号、分号、制表符）的CSV文件。',
        example: '当从欧洲系统导出的CSV使用分号分隔且编码为Latin-1时，需要使用 pd.read_csv("file.csv", sep=";", encoding="latin-1")',
        keyConcepts: ['encoding参数', 'sep参数', '错误处理'],
        practicalTips: ['先用文本编辑器查看文件编码', '遇到乱码时尝试不同编码', '使用 errors="replace" 避免读取中断']
      },
      {
        id: '2',
        text: '使用正则清洗包含货币符号和千分位的金额字段',
        description: '学习使用 str.replace 配合正则表达式去除货币符号、千分位逗号，并将字符串转换为数值类型。',
        example: '将 "$1,234.56" 或 "€1.234,56" 转换为 1234.56，需要处理不同格式的货币表示。',
        keyConcepts: ['正则表达式', 'str.replace', 'pd.to_numeric', '字符串清洗'],
        practicalTips: ['先统一货币符号', '分步处理：去符号→去逗号→转数值', '使用 errors="coerce" 处理异常值']
      },
      {
        id: '3',
        text: '基于条件逻辑填充缺失的 customer_id',
        description: '学习使用条件判断（布尔索引、np.where）为缺失的 customer_id 生成填充值，确保数据完整性。',
        example: '对于金额>0但customer_id缺失的记录，生成 "Guest_随机数" 作为临时标识。',
        keyConcepts: ['布尔索引', 'np.where', '条件填充', '缺失值处理'],
        practicalTips: ['先分析缺失模式', '区分完全缺失和部分缺失', '记录填充规则便于追溯']
      },
      {
        id: '4',
        text: '强制转换日期格式并剔除未来日期',
        description: '学习使用 pd.to_datetime 处理多种日期格式，并使用布尔索引过滤掉不合理的未来日期。',
        example: '处理 "2023/01/01"、"01-01-2023"、"2023年1月1日" 等多种格式，并剔除大于今天的日期。',
        keyConcepts: ['pd.to_datetime', 'format参数', '日期比较', '数据验证'],
        practicalTips: ['使用 infer_datetime_format=True 加速解析', '设置 errors="coerce" 处理无法解析的日期', '使用 pd.Timestamp("today") 获取当前日期']
      }
    ],
    knowledgePoints: [
      {
        id: '1',
        title: '数据读取与导入',
        level: 0,
        description: '从各种数据源读取数据到Pandas DataFrame',
        example: 'pd.read_csv("data.csv", encoding="utf-8")',
        keyPoints: ['支持多种文件格式', '可指定编码和分隔符', '提供丰富的参数控制'],
        commonMistakes: ['忽略编码问题导致乱码', '未指定分隔符导致解析错误']
      },
      {
        id: '1.1',
        title: 'CSV文件读取',
        level: 1,
        parentId: '1',
        description: '使用 pd.read_csv 读取CSV格式数据',
        example: 'pd.read_csv("file.csv", sep=",", header=0)',
        keyPoints: ['sep参数指定分隔符', 'header参数指定表头行', 'encoding参数处理编码'],
        commonMistakes: ['默认分隔符不匹配', '编码设置错误']
      },
      {
        id: '1.2',
        title: '编码处理',
        level: 1,
        parentId: '1',
        description: '处理不同编码格式的文本数据',
        example: 'pd.read_csv("file.csv", encoding="utf-8")',
        keyPoints: ['常见编码：UTF-8、GBK、Latin-1', '使用 chardet 检测编码', 'errors参数控制错误处理'],
        commonMistakes: ['未指定编码导致乱码', '编码转换丢失数据']
      },
      {
        id: '2',
        title: '字符串清洗',
        level: 0,
        description: '使用字符串方法清洗和转换文本数据',
        example: 'df["col"].str.replace("old", "new", regex=True)',
        keyPoints: ['str访问器提供字符串方法', '支持正则表达式', '可链式调用'],
        commonMistakes: ['忘记使用 str 访问器', '正则表达式语法错误']
      },
      {
        id: '2.1',
        title: '正则表达式替换',
        level: 1,
        parentId: '2',
        description: '使用正则表达式进行复杂字符串替换',
        example: 'df["amount"].str.replace(r"[$€,]", "", regex=True)',
        keyPoints: ['regex=True 启用正则', '使用字符类匹配多种模式', '注意转义特殊字符'],
        commonMistakes: ['未设置 regex=True', '正则表达式匹配范围过大']
      },
      {
        id: '2.2',
        title: '数值转换',
        level: 1,
        parentId: '2',
        description: '将字符串转换为数值类型',
        example: 'pd.to_numeric(df["col"], errors="coerce")',
        keyPoints: ['errors参数控制异常处理', 'coerce将无效值转为NaN', 'downcast参数优化内存'],
        commonMistakes: ['未处理转换失败的情况', '忽略数据类型溢出']
      },
      {
        id: '3',
        title: '缺失值处理',
        level: 0,
        description: '检测、填充和处理数据中的缺失值',
        example: 'df["col"].fillna(df["col"].mean())',
        keyPoints: ['isnull()检测缺失', 'fillna()填充缺失', 'dropna()删除缺失'],
        commonMistakes: ['直接删除大量缺失数据', '填充方法选择不当']
      },
      {
        id: '3.1',
        title: '条件填充',
        level: 1,
        parentId: '3',
        description: '基于条件逻辑进行针对性填充',
        example: 'np.where(df["amount"]>0, "Guest_"+id, df["customer_id"])',
        keyPoints: ['使用布尔索引定位', 'np.where实现条件选择', '保持数据一致性'],
        commonMistakes: ['条件设置错误', '填充值类型不匹配']
      },
      {
        id: '4',
        title: '日期时间处理',
        level: 0,
        description: '解析、转换和操作日期时间数据',
        example: 'pd.to_datetime(df["date"], format="%Y-%m-%d")',
        keyPoints: ['自动推断日期格式', '支持自定义格式', '时区处理'],
        commonMistakes: ['格式字符串不匹配', '时区设置错误']
      },
      {
        id: '4.1',
        title: '日期格式转换',
        level: 1,
        parentId: '4',
        description: '将各种格式的日期字符串转为标准日期类型',
        example: 'pd.to_datetime(df["date"], infer_datetime_format=True)',
        keyPoints: ['infer_datetime_format加速', 'format参数精确控制', 'errors参数容错'],
        commonMistakes: ['格式字符串错误', '未处理无效日期']
      }
    ],
    story: '海外仓系统导出了多个格式混乱的CSV文件，分析师需要将其清洗为标准结构。数据包含订单编号、金额、客户ID和日期等字段，但存在编码错误、货币符号混杂、ID缺失和日期格式不统一等问题。',
    task: '清洗并标准化数据，确保金额字段为数值型、客户ID无缺失、日期格式统一且不含未来日期。',
    businessContext: '跨境电商公司需要整合来自不同国家仓库的销售数据，为后续的库存优化和销售预测提供干净的数据基础。数据质量问题直接影响业务决策的准确性。',
    stakeholders: ['数据分析师', '业务运营团队', '财务部门', '仓储管理团队'],
    keyChallenges: ['多源数据格式不一致', '货币符号和格式差异', '缺失值处理策略', '日期格式国际化'],
    successCriteria: ['所有金额字段转为数值型', 'customer_id无缺失值', '日期格式统一为YYYY-MM-DD', '剔除所有未来日期'],
    dataDictionary: [
      { column: 'order_id', meaning: '订单编号', dirtyFeatures: '部分缺失或格式异常', dataType: 'string', example: 'ORD-00001' },
      { column: 'amount', meaning: '订单金额', dirtyFeatures: '带$、€符号，千位分隔逗号', dataType: 'string→float', example: '$1,234.56' },
      { column: 'customer_id', meaning: '客户ID', dirtyFeatures: '存在空值', dataType: 'string', example: 'CUST_001' },
      { column: 'date', meaning: '下单日期', dirtyFeatures: '多种格式，含未来日期', dataType: 'string→datetime', example: '2023/01/01' }
    ]
  },
  project_2: {
    difficulty: '入门',
    estimatedTime: '30-45分钟',
    prerequisites: [
      '掌握 pivot_table 和 groupby 基础',
      '了解时间序列数据概念',
      '熟悉 DataFrame 重塑操作'
    ],
    learningPath: ['数据透视', '时间间隔', '缺失值处理'],
    estimatedTimePerStep: ['10-15分钟', '10-15分钟', '5-10分钟'],
    commonPitfalls: [
      'pivot_table 的 aggfunc 参数设置错误',
      'diff 计算时未按用户分组',
      'fillna 填充了整个 DataFrame 而非特定列'
    ],
    objectives: [
      {
        id: '1',
        text: '掌握 pivot_table 和 groupby 的数据重塑',
        description: '学习使用 pivot_table 或 groupby + unstack 将长格式数据转为宽格式，便于后续分析。',
        example: '将 (user_id, action_type) 的长格式数据转为以 user_id 为行、action_type 为列的宽表。',
        keyConcepts: ['pivot_table', 'groupby', 'unstack', '长宽格式转换'],
        practicalTips: ['先确定索引、列和值', '选择合适的聚合函数', '处理重复值']
      },
      {
        id: '2',
        text: '使用 diff 和 shift 计算时间间隔',
        description: '学习使用 diff 计算相邻记录的时间差，使用 shift 创建会话窗口。',
        example: '计算同一用户两次行为之间的时间间隔，识别会话边界（间隔>30分钟为新会话）。',
        keyConcepts: ['diff', 'shift', 'cumsum', '时间窗口'],
        practicalTips: ['先按用户和时间排序', '注意时间单位统一', '合理设置会话超时阈值']
      },
      {
        id: '3',
        text: '处理透视后产生的大量 NaN 值',
        description: '学习处理数据透视后产生的缺失值，选择合适的填充策略。',
        example: '用户未执行某种行为时对应列为NaN，需要填充为0表示未发生。',
        keyConcepts: ['fillna', '缺失值策略', '数据完整性'],
        practicalTips: ['区分0和NaN的语义', '选择合适的填充值', '记录填充规则']
      }
    ],
    knowledgePoints: [
      {
        id: '1',
        title: '数据重塑',
        level: 0,
        description: '改变DataFrame的结构以适应分析需求',
        example: 'df.pivot_table(index="user", columns="action", values="count")',
        keyPoints: ['长格式适合存储', '宽格式适合分析', '灵活转换'],
        commonMistakes: ['索引选择错误', '值列包含非数值数据']
      },
      {
        id: '1.1',
        title: '透视表',
        level: 1,
        parentId: '1',
        description: '使用 pivot_table 创建数据透视表',
        example: 'df.pivot_table(index="user_id", columns="action_type", aggfunc="count")',
        keyPoints: ['index参数设置行', 'columns参数设置列', 'aggfunc指定聚合'],
        commonMistakes: ['aggfunc不匹配数据类型', '忘记处理重复值']
      },
      {
        id: '2',
        title: '时间序列操作',
        level: 0,
        description: '处理时间序列数据的专用方法',
        example: 'df.groupby("user")["time"].diff()',
        keyPoints: ['diff计算差分', 'shift数据移位', 'rolling移动窗口'],
        commonMistakes: ['未按时间排序', '忽略时间单位']
      }
    ],
    story: '用户点击流数据是典型的长格式数据，无法直接做相关性分析。需要通过 Pandas 将其重塑为 AI 训练所需的宽表特征。',
    task: '将长格式点击流数据重塑为宽表，计算用户行为时间间隔和会话窗口，处理产生的 NaN 值。',
    businessContext: '电商平台需要分析用户行为模式，为推荐系统提供特征工程支持。原始点击流数据需要转换为用户级别的特征宽表。',
    stakeholders: ['算法工程师', '产品经理', '数据分析师'],
    keyChallenges: ['数据量大', '行为类型多样', '会话定义复杂'],
    successCriteria: ['每个用户一行记录', '行为类型转为列', '时间间隔计算正确', '会话窗口划分合理'],
    dataDictionary: [
      { column: 'user_id', meaning: '用户标识', dirtyFeatures: '无', dataType: 'string', example: 'USER_001' },
      { column: 'action_type', meaning: '行为类型', dirtyFeatures: '包含点击、加购、收藏等', dataType: 'string', example: 'click' },
      { column: 'timestamp', meaning: '时间戳', dirtyFeatures: '需要计算间隔', dataType: 'datetime', example: '2023-01-01 10:00:00' },
      { column: 'page', meaning: '页面路径', dirtyFeatures: '无', dataType: 'string', example: '/home' }
    ]
  },
  project_3: {
    difficulty: '中级',
    estimatedTime: '45-60分钟',
    prerequisites: [
      '掌握 Pandas groupby 和 apply 基础操作',
      '了解集合与列表操作',
      '理解支持度、置信度、提升度等基本概念',
      '已安装 mlxtend 库'
    ],
    learningPath: ['构建购物篮清单', 'One-Hot编码转换', '频繁项集挖掘', '关联规则计算与筛选'],
    estimatedTimePerStep: ['10-15分钟', '10-15分钟', '10-15分钟', '10-15分钟'],
    commonPitfalls: [
      'groupby后直接使用list转换，未去重导致同一订单中重复商品影响结果',
      'TransactionEncoder.fit 时传入的不是列表的列表结构',
      'apriori 的 min_support 设置过高导致无频繁项集',
      'association_rules 的 metric 参数选择错误（如用support而非confidence）',
      '忘记将 One-Hot 矩阵转为布尔类型导致 apriori 报错'
    ],
    objectives: [
      {
        id: '1',
        text: '使用 groupby 构建购物篮清单（列表的列表结构）',
        description: '学习使用 groupby 按订单聚合商品，将每个订单中的商品名称聚合为列表，最终形成 TransactionEncoder 所需的列表的列表格式。',
        example: '将订单数据按 order_id 分组，每个订单得到 ["牛奶", "面包", "黄油"] 的商品列表，所有订单组成一个大列表。',
        keyConcepts: ['groupby聚合', '列表推导', '数据重塑', '购物篮表示'],
        practicalTips: ['先对商品去重，避免同一订单内重复商品', '检查空订单并过滤', '确保最终结构为 list of lists']
      },
      {
        id: '2',
        text: '使用 TransactionEncoder 将购物篮转为 One-Hot 布尔矩阵',
        description: '学习使用 mlxtend.preprocessing.TransactionEncoder 将购物篮列表转换为 One-Hot 编码的布尔矩阵，为 Apriori 算法准备输入数据。',
        example: '将 [["牛奶", "面包"], ["牛奶", "黄油"]] 转为 DataFrame，列为商品，值为 True/False。',
        keyConcepts: ['TransactionEncoder', 'One-Hot编码', '布尔矩阵', '稀疏矩阵'],
        practicalTips: ['使用 fit_transform 一步完成转换', '结果转为 DataFrame 并设置列名便于查看', '确保数据类型为 bool 而非 int']
      },
      {
        id: '3',
        text: '使用 apriori 算法挖掘频繁项集并计算关联规则',
        description: '学习使用 mlxtend.frequent_patterns 中的 apriori 和 association_rules 挖掘频繁项集，并计算支持度、置信度和提升度。',
        example: '设置 min_support=0.05 找出支持度大于5%的频繁项集，然后计算 {牛奶} → {面包} 的置信度和提升度。',
        keyConcepts: ['apriori算法', '频繁项集', '支持度', '置信度', '提升度', 'association_rules'],
        practicalTips: ['从较高的 min_support 开始，逐步降低', '优先关注提升度>1的规则才有正向关联', '使用 num_itemsets 参数控制输出数量']
      },
      {
        id: '4',
        text: '基于业务目标筛选有价值的关联规则',
        description: '学习根据实际业务需求（如捆绑销售、货架摆放）筛选关联规则，识别真正有商业价值的商品组合。',
        example: '筛选置信度>0.5且提升度>1.2的规则，发现 {尿布} → {啤酒} 的强关联，用于设计捆绑促销策略。',
        keyConcepts: ['规则筛选', '业务解读', '捆绑销售', '推荐策略'],
        practicalTips: ['提升度>1才表示正相关', '同时关注规则的前件和后件支持度', '结合商品利润率评估规则价值']
      }
    ],
    knowledgePoints: [
      {
        id: '1',
        title: '关联规则挖掘概述',
        level: 0,
        description: '从大规模交易数据中发现商品之间有趣关联关系的技术',
        example: '超市中发现买尿布的顾客往往也会买啤酒',
        keyPoints: ['属于无监督学习方法', '经典应用场景是购物篮分析', '核心指标：支持度、置信度、提升度'],
        commonMistakes: ['将关联规则等同于因果关系', '忽略业务场景盲目应用']
      },
      {
        id: '1.1',
        title: 'Apriori算法原理',
        level: 1,
        parentId: '1',
        description: '基于先验性质的频繁项集挖掘算法，利用"频繁项集的所有子集也必须是频繁的"这一性质进行剪枝',
        example: '如果 {牛奶,面包,黄油} 是频繁的，那么 {牛奶,面包} 也必须是频繁的',
        keyPoints: ['逐层搜索的迭代方法', '利用Apriori性质进行剪枝', '需要多次扫描数据集'],
        commonMistakes: ['不理解算法复杂度随项集大小指数增长', 'min_support设置不合理']
      },
      {
        id: '1.2',
        title: '核心评估指标',
        level: 1,
        parentId: '1',
        description: '衡量关联规则质量和重要性的三个核心指标',
        example: 'support=0.1, confidence=0.6, lift=1.5',
        keyPoints: ['支持度：项集出现的频率', '置信度：规则的可预测程度', '提升度：规则的实际价值'],
        commonMistakes: ['只看置信度忽略支持度', '提升度<1的规则也有正相关意义']
      },
      {
        id: '1.2.1',
        title: '支持度(Support)',
        level: 2,
        parentId: '1.2',
        description: '项集在所有交易中出现的比例，用于衡量规则的普遍性',
        example: 'support({牛奶,面包}) = 含牛奶和面包的订单数 / 总订单数',
        keyPoints: ['过滤掉出现频率太低的稀有组合', 'min_support阈值需要根据数据量调整'],
        commonMistakes: ['min_support设置过低导致计算量爆炸', 'min_support设置过高过滤掉有价值的规则']
      },
      {
        id: '1.2.2',
        title: '置信度(Confidence)',
        level: 2,
        parentId: '1.2',
        description: '在包含前件的交易中，同时包含后件的比例',
        example: 'confidence(X→Y) = support(X∪Y) / support(X)',
        keyPoints: ['衡量规则的可靠性', '高置信度不一定代表有意义的规则'],
        commonMistakes: ['忽略前件本身的支持度', '置信度高但提升度低的规则价值有限']
      },
      {
        id: '1.2.3',
        title: '提升度(Lift)',
        level: 2,
        parentId: '1.2',
        description: '规则置信度与后件支持度的比值，衡量关联的实际强度',
        example: 'lift(X→Y) = confidence(X→Y) / support(Y)',
        keyPoints: ['lift=1表示独立', 'lift>1表示正相关', 'lift<1表示负相关'],
        commonMistakes: ['只看置信度不看提升度', '将lift接近1的规则误认为强关联']
      },
      {
        id: '2',
        title: '购物篮数据预处理',
        level: 0,
        description: '将原始交易数据转换为适合关联规则挖掘的格式',
        example: 'df.groupby("order_id")["product"].apply(list)',
        keyPoints: ['按交易ID聚合商品', '去重处理', '过滤无效交易'],
        commonMistakes: ['未去重导致同一商品在一个订单中重复', '保留空订单影响计算']
      },
      {
        id: '2.1',
        title: 'TransactionEncoder',
        level: 1,
        parentId: '2',
        description: 'mlxtend提供的将购物篮列表转为One-Hot编码的工具',
        example: 'te = TransactionEncoder(); te_ary = te.fit_transform(transactions)',
        keyPoints: ['输入必须是列表的列表', '输出为numpy布尔数组', '可通过columns_获取商品名'],
        commonMistakes: ['输入格式错误', '忘记转换为DataFrame', '未使用布尔类型']
      },
      {
        id: '3',
        title: 'mlxtend频繁模式挖掘',
        level: 0,
        description: '使用mlxtend库进行频繁项集和关联规则挖掘',
        example: 'from mlxtend.frequent_patterns import apriori, association_rules',
        keyPoints: ['apriori用于挖掘频繁项集', 'association_rules用于生成规则', '支持多种评估指标'],
        commonMistakes: ['未安装mlxtend', '参数设置不当', '未处理大数据集内存问题']
      },
      {
        id: '3.1',
        title: 'apriori函数',
        level: 1,
        parentId: '3',
        description: '从One-Hot矩阵中挖掘支持度大于阈值的频繁项集',
        example: 'frequent_itemsets = apriori(df, min_support=0.05, use_colnames=True)',
        keyPoints: ['min_support控制最小支持度', 'use_colnames=True显示商品名', '返回DataFrame格式'],
        commonMistakes: ['min_support设置不合理', '忘记use_colnames', '输入数据非布尔型']
      },
      {
        id: '3.2',
        title: 'association_rules函数',
        level: 1,
        parentId: '3',
        description: '从频繁项集中生成并筛选关联规则',
        example: 'rules = association_rules(frequent_itemsets, metric="confidence", min_threshold=0.6)',
        keyPoints: ['metric可选confidence/lift/support', 'min_threshold设置阈值', '返回antecedents和consequents'],
        commonMistakes: ['metric选择不当', '阈值设置过高无结果', '不理解antecedents/consequents含义']
      }
    ],
    story: '某连锁超市的采购经理小王最近接到一个任务：总部要求在下季度的促销方案中引入"捆绑销售"策略。小王手头有过去6个月的所有收银流水数据，但他不知道如何从海量交易中发现哪些商品经常一起被购买。他听说过"啤酒与尿布"的经典案例，想在自己的数据中找出类似的关联。于是，小王决定使用关联规则挖掘技术，先按订单将商品聚合成购物篮，然后将数据转为One-Hot矩阵，再用Apriori算法找出频繁项集，最后计算支持度、置信度和提升度，筛选出真正有商业价值的商品组合用于设计捆绑套餐和货架陈列优化。',
    task: '基于超市交易数据，使用Apriori算法挖掘频繁项集并生成关联规则，筛选出支持度>0.03、置信度>0.4且提升度>1.0的强关联规则，为捆绑销售策略提供数据支持。',
    businessContext: '零售行业的核心竞争力之一是精准的商品组合策略。通过关联规则挖掘，超市可以发现顾客购物行为中的隐藏模式：哪些商品经常一起购买、哪些商品可以捆绑促销、货架如何摆放能提高连带率。传统的经验判断往往受限于个人认知，而数据驱动的关联分析能客观发现跨品类的关联关系（如啤酒与尿布、牛奶与面包），直接转化为捆绑销售、交叉推荐、货架布局等可执行的商业策略，预计可提升客单价10%-15%。',
    stakeholders: ['采购经理', '市场营销团队', '门店运营主管', '数据分析师', '品类管理专员'],
    keyChallenges: ['交易数据量大，需要合理设置支持度阈值平衡计算效率与结果完整性', '同一订单内商品重复需要去重处理', '大量规则中筛选出有商业价值的规则需要业务判断', '稀疏矩阵导致内存占用高', '季节性商品关联关系可能随时间变化'],
    successCriteria: ['成功构建购物篮列表结构', 'One-Hot编码矩阵正确生成', '挖掘出至少10条频繁项集', '筛选出置信度>0.4且提升度>1.0的关联规则', '输出规则按提升度降序排列'],
    dataDictionary: [
      { column: 'transaction_id', meaning: '交易流水号', dirtyFeatures: '无', dataType: 'string', example: 'TXN-20231001-001' },
      { column: 'order_id', meaning: '订单编号（同一订单可能有多条记录）', dirtyFeatures: '无', dataType: 'string', example: 'ORD-10086' },
      { column: 'product_name', meaning: '商品名称', dirtyFeatures: '存在大小写不一致', dataType: 'string', example: 'Milk / milk' },
      { column: 'category', meaning: '商品品类', dirtyFeatures: '无', dataType: 'string', example: 'Dairy' },
      { column: 'quantity', meaning: '购买数量', dirtyFeatures: '存在0值和负值（退货）', dataType: 'int', example: '2' },
      { column: 'unit_price', meaning: '单价', dirtyFeatures: '无', dataType: 'float', example: '12.50' },
      { column: 'timestamp', meaning: '交易时间戳', dirtyFeatures: '无', dataType: 'datetime', example: '2023-10-01 14:30:00' }
    ]
  },
  project_4: {
    difficulty: '中级',
    estimatedTime: '45-60分钟',
    prerequisites: [
      '掌握 Pandas groupby 和聚合操作',
      '理解 datetime 类型及时间差计算',
      '了解分位数和分箱概念',
      '熟悉 DataFrame 的列操作和条件赋值'
    ],
    learningPath: ['计算Recency', '计算Frequency', '计算Monetary', 'pd.qcut分箱', 'RFM评分与分层'],
    estimatedTimePerStep: ['8-12分钟', '8-12分钟', '8-12分钟', '10-15分钟', '8-12分钟'],
    commonPitfalls: [
      'Recency计算时使用当前时间而非数据集中的最大日期',
      'Frequency计算时未去重，将同一订单的多次记录重复计数',
      'Monetary计算时未按客户聚合，直接对所有记录求和',
      'pd.qcut时数据中存在重复值导致分箱边界冲突',
      'R的评分方向与其他两个相反（R越小分数越高）',
      'qcut的labels顺序设置错误导致评分逻辑反转'
    ],
    objectives: [
      {
        id: '1',
        text: '计算 Recency（最近消费间隔）',
        description: '学习以客户为单位，计算每个客户最近一次消费距离分析基准日期的天数。Recency越小表示客户越活跃。',
        example: '今天是2024-01-01，客户A最后一次消费是2023-12-28，则Recency=4天。',
        keyConcepts: ['datetime运算', 'groupby聚合', '时间差计算', 'max日期'],
        practicalTips: ['使用数据集中的最大日期作为基准日', '按customer_id分组取order_date的最大值', '结果转为天数整数']
      },
      {
        id: '2',
        text: '计算 Frequency（消费频率）',
        description: '学习统计每个客户在分析周期内的消费次数（去重订单数）。Frequency越高表示客户忠诚度越高。',
        example: '客户B在2023年共有12个不同订单，则Frequency=12。',
        keyConcepts: ['去重计数', 'nunique', '订单去重', '消费频次'],
        practicalTips: ['按customer_id和order_id去重后再计数', '注意区分订单行数和订单数', '可结合时间窗口限定分析周期']
      },
      {
        id: '3',
        text: '计算 Monetary（消费金额）',
        description: '学习汇总每个客户在分析周期内的累计消费金额。Monetary越高表示客户价值越大。',
        example: '客户C在2023年所有订单金额总和为¥15,680，则Monetary=15680。',
        keyConcepts: ['金额汇总', 'sum聚合', '按客户分组', '累计消费'],
        practicalTips: ['先按订单去重避免重复计算', '注意货币单位统一', '可过滤退款订单']
      },
      {
        id: '4',
        text: '使用 pd.qcut 对 R/F/M 进行分箱评分',
        description: '学习使用 pd.qcut 将R、F、M三个指标分别等频分为4个等级（1-4分），注意Recency是越小越好，评分方向与其他两个相反。',
        example: 'Recency最小的25%客户给4分，最大的25%给1分；Frequency/Monetary最大的25%给4分。',
        keyConcepts: ['pd.qcut', '等频分箱', '四分位数', '评分映射', 'labels参数'],
        practicalTips: ['R的labels要反向设置（["4","3","2","1"]）', 'qcut要求数据无重复边界，可用rank预处理', '4分制比5分制更易解读']
      },
      {
        id: '5',
        text: '基于 RFM 评分进行客户价值分层',
        description: '学习将R、F、M三个评分组合成RFM_Score，并根据评分规则将客户划分为不同价值层级（如重要价值客户、重要保持客户等）。',
        example: 'RFM_Score=444表示最近消费、高频、高金额的重要价值客户；RFM_Score=111表示流失客户。',
        keyConcepts: ['评分组合', '客户分层', '价值标签', '业务规则'],
        practicalTips: ['可基于总分或分项组合分层', '常见8类分层法：重要价值/保持/发展/挽留等', '分层结果需与业务方确认']
      }
    ],
    knowledgePoints: [
      {
        id: '1',
        title: 'RFM模型概述',
        level: 0,
        description: '客户价值分析的经典模型，通过Recency、Frequency、Monetary三个维度评估客户价值',
        example: '将客户分为重要价值客户、重要保持客户、新客户、流失客户等8个层级',
        keyPoints: ['R=最近消费时间', 'F=消费频率', 'M=消费金额', '适用于有交易行为的客户'],
        commonMistakes: ['将RFM用于无交易行为的场景', '三个指标权重设置不合理']
      },
      {
        id: '1.1',
        title: 'Recency（最近消费）',
        level: 1,
        parentId: '1',
        description: '客户最近一次消费距离现在的时间间隔，衡量客户活跃度',
        example: 'R=3表示客户3天前刚消费过，R=365表示一年未消费',
        keyPoints: ['数值越小客户越活跃', '基准日期通常取数据集中最大日期', '计算的是天数差'],
        commonMistakes: ['使用分析当天而非数据截止日', '未按客户分组直接取全局最大', '忘记转为天数']
      },
      {
        id: '1.2',
        title: 'Frequency（消费频率）',
        level: 1,
        parentId: '1',
        description: '客户在特定周期内的消费次数，衡量客户忠诚度',
        example: 'F=12表示客户一年消费了12次',
        keyPoints: ['统计的是订单数而非订单行数', '需要去重处理', '周期通常为一年'],
        commonMistakes: ['未去重导致同一订单重复计数', '将商品行数当作订单数', '周期不统一']
      },
      {
        id: '1.3',
        title: 'Monetary（消费金额）',
        level: 1,
        parentId: '1',
        description: '客户在特定周期内的累计消费金额，衡量客户贡献度',
        example: 'M=15800表示客户累计消费15800元',
        keyPoints: ['按客户汇总所有订单金额', '注意退款和优惠券处理', '单位需统一'],
        commonMistakes: ['未按客户分组直接全局求和', '包含退款金额', '货币单位不统一']
      },
      {
        id: '2',
        title: '数据分箱技术',
        level: 0,
        description: '将连续型数据划分为离散区间的技术，便于分级和评分',
        example: '将年龄分为青年(18-35)、中年(36-50)、老年(51+)三个区间',
        keyPoints: ['等频分箱：每箱样本数相等', '等距分箱：每箱区间长度相等', '自定义分箱：基于业务规则'],
        commonMistakes: ['分箱数选择不当', '边界值归属不明确', '未考虑数据分布']
      },
      {
        id: '2.1',
        title: 'pd.qcut等频分箱',
        level: 1,
        parentId: '2',
        description: '基于分位数将数据等频划分为指定数量的区间',
        example: 'pd.qcut(df["Recency"], 4, labels=["4","3","2","1"])',
        keyPoints: ['每箱包含大致相同数量的样本', '自动处理边界', 'labels参数设置标签'],
        commonMistakes: ['数据中存在大量重复值导致分箱失败', 'labels数量与分箱数不匹配', '未处理边界冲突']
      },
      {
        id: '2.2',
        title: 'pd.cut等距分箱',
        level: 1,
        parentId: '2',
        description: '基于区间范围将数据等距划分为指定数量的区间',
        example: 'pd.cut(df["Age"], bins=[0,18,35,50,100], labels=["少年","青年","中年","老年"])',
        keyPoints: ['每箱区间长度相等', '需要指定bins或箱数', '适合均匀分布数据'],
        commonMistakes: ['bins边界设置不合理', '未覆盖全部数据范围', '标签与区间不匹配']
      },
      {
        id: '3',
        title: '客户分层方法',
        level: 0,
        description: '基于RFM评分将客户划分为不同价值层级的方法',
        example: '重要价值客户(R=4,F=4,M=4)、重要保持客户(R=2,F=4,M=4)、新客户(R=4,F=1,M=1)',
        keyPoints: ['常见8类分层法', '可基于总分或组合规则', '分层结果需可执行'],
        commonMistakes: ['分层过于复杂难以执行', '未结合业务实际', '分层标准不统一']
      },
      {
        id: '3.1',
        title: '经典8类分层',
        level: 1,
        parentId: '3',
        description: '基于RFM三维评分的经典客户价值分层体系',
        example: '444=重要价值客户, 441=重要发展客户, 144=重要保持客户, 111=流失客户',
        keyPoints: ['重要价值客户：核心维护', '重要保持客户：激活召回', '新客户：培养成长', '流失客户：挽回或放弃'],
        commonMistakes: ['机械套用分层标准', '忽略行业差异', '未定期更新分层']
      }
    ],
    story: '某电商平台的用户运营负责人小李发现，公司的营销预算一直在平摊给所有用户，但ROI却逐年下降。她意识到必须将用户按照价值分层，实现"千人千面"的精准运营。小李从数据仓库中提取了过去一年的订单数据，决定使用RFM模型对客户进行价值评估：计算每个客户最近一次购买距今多少天（Recency）、一年内购买了多少次（Frequency）、累计消费了多少钱（Monetary）。然后将这三个指标分别用pd.qcut分成4个等级，给每个客户打上RFM标签。最终，她将客户分为重要价值客户（重点维护）、重要保持客户（流失预警）、新客户（培养成长）、流失客户（低成本召回）等8个群体，为运营团队提供了清晰的客户画像和差异化运营策略依据。',
    task: '基于一年的订单交易数据，计算每个客户的R/F/M三个指标，使用pd.qcut进行四分位分箱评分（1-4分），组合成RFM_Score，并将客户划分为8个经典价值层级。',
    businessContext: '在流量红利见顶的背景下，粗放式运营已难以为继。RFM客户分群是精细化运营的基石：通过量化客户的近期活跃度、消费频次和贡献金额，识别出高价值客户、潜力客户、流失风险客户等不同群体。运营团队可以针对不同群体制定差异化策略——给高价值客户提供VIP服务，给流失风险客户发送优惠券召回，给新客户设计成长路径。相比"一刀切"的运营模式，RFM分层能显著提升营销ROI和客户生命周期价值（LTV）。',
    stakeholders: ['用户运营经理', '市场营销总监', '数据分析师', '客服主管', '产品经理'],
    keyChallenges: ['数据中存在同一订单多行记录需要去重', '退货和取消订单需要特殊处理', 'qcut分箱时边界值冲突', 'R的评分方向与F/M相反容易混淆', '分层标准需要结合业务实际调整', '分析基准日的选择影响Recency计算'],
    successCriteria: ['R/F/M三个指标计算正确', '使用pd.qcut成功分为4个等级', 'R的评分方向正确（越小分越高）', '生成RFM_Score列', '客户成功划分为8个层级', '各层级人数分布合理'],
    dataDictionary: [
      { column: 'customer_id', meaning: '客户唯一标识', dirtyFeatures: '无', dataType: 'string', example: 'CUST-9527' },
      { column: 'order_id', meaning: '订单编号（同一订单可能多行）', dirtyFeatures: '无', dataType: 'string', example: 'ORD-2023-8892' },
      { column: 'order_date', meaning: '订单日期', dirtyFeatures: '无', dataType: 'datetime', example: '2023-06-15' },
      { column: 'product_id', meaning: '商品编号', dirtyFeatures: '无', dataType: 'string', example: 'SKU-1001' },
      { column: 'quantity', meaning: '购买数量', dirtyFeatures: '存在负值（退货）', dataType: 'int', example: '2' },
      { column: 'unit_price', meaning: '商品单价', dirtyFeatures: '无', dataType: 'float', example: '99.00' },
      { column: 'total_amount', meaning: '订单行金额（quantity * unit_price）', dirtyFeatures: '存在负值', dataType: 'float', example: '198.00' },
      { column: 'order_status', meaning: '订单状态', dirtyFeatures: '包含completed/refunded/cancelled', dataType: 'string', example: 'completed' }
    ]
  },
  project_5: {
    difficulty: '中级',
    estimatedTime: '45-60分钟',
    prerequisites: [
      '已完成project_4的RFM计算',
      '了解K-Means聚类算法基本原理',
      '掌握数据标准化概念',
      '已安装scikit-learn库'
    ],
    learningPath: ['RFM特征准备', 'Z-Score标准化', 'K-Means聚类', '轮廓系数评估', '聚类结果业务解读'],
    estimatedTimePerStep: ['5-8分钟', '8-12分钟', '10-15分钟', '8-12分钟', '10-15分钟'],
    commonPitfalls: [
      '未进行标准化直接聚类，导致Monetary量级主导距离计算',
      'K值选择仅凭经验，未用轮廓系数评估',
      'random_state未固定导致结果不可复现',
      '将聚类标签直接当作最终客户分层，未做特征均值分析',
      '忽略轮廓系数为负的簇，强行解释',
      '标准化时只对部分特征操作，遗漏重要维度'
    ],
    objectives: [
      {
        id: '1',
        text: '对 RFM 特征进行 Z-Score 标准化',
        description: '学习使用StandardScaler或手动计算(x-mean)/std对RFM特征进行标准化，消除量纲差异，使三个特征在聚类中权重均衡。',
        example: 'Monetary的量级可能是10000，而Frequency只有10，标准化后两者都在同一尺度上。',
        keyConcepts: ['Z-Score标准化', '均值', '标准差', '量纲消除', 'StandardScaler'],
        practicalTips: ['必须标准化后再聚类', '可手动计算或使用sklearn的StandardScaler', '标准化后数据均值为0，标准差为1']
      },
      {
        id: '2',
        text: '使用 sklearn 的 KMeans 进行聚类（n_clusters=5）',
        description: '学习调用sklearn.cluster.KMeans进行客户聚类，设置合适的参数如n_clusters、random_state、n_init等。',
        example: 'KMeans(n_clusters=5, random_state=42, n_init=10).fit(X_scaled)',
        keyConcepts: ['n_clusters指定簇数', 'random_state保证可复现', 'n_init避免局部最优'],
        practicalTips: ['先用肘部法则或轮廓系数确定K', 'random_state必须固定', 'n_init建议设为10或auto']
      },
      {
        id: '3',
        text: '使用轮廓系数评估聚类质量',
        description: '学习使用silhouette_score评估聚类效果，理解轮廓系数的含义（-1到1，越接近1越好），并尝试不同K值选择最优解。',
        example: '分别计算K=3,4,5,6时的轮廓系数，选择系数最高且各簇大小均衡的K值。',
        keyConcepts: ['轮廓系数', 'silhouette_score', '聚类评估', '肘部法则', '最优K值'],
        practicalTips: ['轮廓系数>0.5表示聚类效果较好', '需结合业务可解释性选择K', '避免某个簇样本过少']
      },
      {
        id: '4',
        text: '分析各簇的 RFM 特征均值并赋予业务标签',
        description: '学习使用groupby按聚类标签分组，统计每簇的R、F、M均值，结合业务知识为每个簇赋予有意义的名称。',
        example: '簇0：R小F高M高→"高价值活跃客户"；簇1：R大F低M低→"流失客户"。',
        keyConcepts: ['聚类分析', '特征均值', '业务标签', 'groupby聚合', '数据洞察'],
        practicalTips: ['制作各簇特征均值对比表', '可视化雷达图展示各簇特征', '标签要简洁且业务可执行']
      }
    ],
    knowledgePoints: [
      {
        id: '1',
        title: 'K-Means聚类算法',
        level: 0,
        description: '基于距离度量的经典无监督聚类算法，将样本划分为K个簇',
        example: '将客户按RFM特征分为5个群体，每群内部相似度高、群间差异大',
        keyPoints: ['基于欧氏距离', '迭代优化簇中心', '需要预先指定K值', '对初始值敏感'],
        commonMistakes: ['未标准化直接聚类', 'K值选择不当', '忽略算法收敛问题']
      },
      {
        id: '1.1',
        title: '算法原理与步骤',
        level: 1,
        parentId: '1',
        description: 'K-Means通过迭代优化使簇内平方和最小',
        example: '1.随机选K个中心点 → 2.分配样本到最近中心 → 3.更新中心点 → 重复2-3直至收敛',
        keyPoints: ['初始化中心点', '分配步骤(E步)', '更新步骤(M步)', '收敛判断'],
        commonMistakes: ['不理解EM迭代过程', '未设置最大迭代次数', '忽略空簇问题']
      },
      {
        id: '1.2',
        title: 'K值选择方法',
        level: 1,
        parentId: '1',
        description: '确定最优聚类数量的常用方法',
        example: '肘部法则：K=3后惯性下降明显减缓；轮廓系数：K=4时系数最高',
        keyPoints: ['肘部法则(Elbow Method)', '轮廓系数(Silhouette)', '业务可解释性', '簇大小均衡'],
        commonMistakes: ['仅依赖单一指标', '忽略业务场景', 'K值过大导致过拟合']
      },
      {
        id: '2',
        title: '数据标准化',
        level: 0,
        description: '将不同量纲的特征转换到同一尺度，避免某特征主导距离计算',
        example: 'Monetary(0-100000)和Frequency(0-50)标准化后都在相近范围',
        keyPoints: ['Z-Score标准化最常用', '消除量纲影响', '使各特征权重均衡', '聚类前必须标准化'],
        commonMistakes: ['忘记标准化', '只对部分特征标准化', '标准化后未检查异常值']
      },
      {
        id: '2.1',
        title: 'Z-Score标准化',
        level: 1,
        parentId: '2',
        description: '将数据转换为均值为0、标准差为1的标准正态分布',
        example: 'z = (x - mean) / std',
        keyPoints: ['适用于近似正态分布', '对异常值敏感', '保留数据分布形状'],
        commonMistakes: ['在存在极端异常值时使用', '未按列分别计算', '混淆标准化和归一化']
      },
      {
        id: '2.2',
        title: 'Min-Max归一化',
        level: 1,
        parentId: '2',
        description: '将数据线性缩放到[0,1]区间',
        example: 'x_scaled = (x - min) / (max - min)',
        keyPoints: ['结果在固定范围', '对异常值敏感', '适合有明确边界的数据'],
        commonMistakes: ['在聚类中不如Z-Score常用', '新数据可能超出[0,1]范围', '未保存min/max参数']
      },
      {
        id: '3',
        title: '聚类评估指标',
        level: 0,
        description: '量化评估聚类效果的指标',
        example: '轮廓系数0.65表示聚类效果良好，样本与其自身簇匹配度高',
        keyPoints: ['轮廓系数：-1到1', 'CH指数', '惯性(Inertia)', '需多指标综合'],
        commonMistakes: ['只看惯性下降', '忽略业务可解释性', '未检查簇大小分布']
      },
      {
        id: '3.1',
        title: '轮廓系数(Silhouette)',
        level: 1,
        parentId: '3',
        description: '衡量样本与自身簇的相似度相对于最近簇的相似度',
        example: 'silhouette_score(X, labels) 返回-1到1的值',
        keyPoints: ['>0.5表示聚类结构明显', '接近0表示在边界', '<0表示可能分错簇'],
        commonMistakes: ['只看总分不看各簇分数', '对非凸簇不适用', '高维数据可能失效']
      },
      {
        id: '4',
        title: 'sklearn KMeans参数',
        level: 0,
        description: 'scikit-learn中KMeans类的关键参数',
        example: 'KMeans(n_clusters=5, init="k-means++", random_state=42, n_init=10)',
        keyPoints: ['n_clusters: 簇数', 'init: 初始化方法', 'random_state: 随机种子', 'n_init: 运行次数'],
        commonMistakes: ['未设置random_state', 'n_init过小', '忽略max_iter']
      },
      {
        id: '4.1',
        title: '聚类结果分析',
        level: 1,
        parentId: '4',
        description: '对聚类结果进行统计分析并赋予业务含义',
        example: 'df.groupby("cluster")[["Recency","Frequency","Monetary"]].mean()',
        keyPoints: ['计算各簇特征均值', '对比簇间差异', '赋予业务标签', '验证合理性'],
        commonMistakes: ['直接输出标签不做分析', '标签与特征不符', '忽略小簇的特殊性']
      }
    ],
    story: '某电商平台的用户运营团队在使用RFM分箱分层后，发现分箱的边界过于主观，不同季度的分层结果波动很大。数据分析师小张提出：与其人工设定分箱边界，不如让算法自己发现客户的自然群体。她决定使用K-Means聚类算法，基于客户的RFM三个维度特征，通过无监督学习客观地将客户划分为5个群体。首先对RFM进行Z-Score标准化，消除量纲差异；然后用K-Means聚类，通过轮廓系数评估不同K值的效果；最后分析每个群体的RFM均值特征，为它们赋予"高价值活跃客户"、"潜力新客户"、"流失风险客户"等业务标签。这样得到的客户分群更加客观稳定，为精准营销提供了可靠的数据基础。',
    task: '基于已计算好的RFM数据，进行Z-Score标准化后使用K-Means算法将客户聚为5类，计算轮廓系数评估聚类质量，分析每类的RFM特征均值并赋予业务标签。',
    businessContext: 'RFM人工分箱虽然直观，但存在边界主观性强、难以适应数据分布变化的问题。K-Means聚类通过算法自动发现数据的自然结构，能够更客观地识别客户群体。与RFM分箱相比，聚类结果更稳定、更能反映数据的内在模式。运营团队可以基于聚类结果设计更精准的营销策略：对"高价值活跃客户"提供VIP专属服务，对"潜力客户"推送满减券刺激消费，对"流失风险客户"发送召回短信。数据驱动的客户分群是精细化运营和个性化推荐的基础设施。',
    stakeholders: ['数据分析师', '用户运营经理', '市场营销总监', '产品经理', '算法工程师'],
    keyChallenges: ['RFM三个特征量纲差异大，必须标准化', 'K值选择需要平衡统计指标和业务可解释性', '聚类结果可能不稳定，需要固定random_state', '轮廓系数高不代表业务上有意义', '异常值对K-Means影响较大', '需要将聚类结果转化为可执行的运营策略'],
    successCriteria: ['RFM特征完成Z-Score标准化', '成功运行K-Means聚类', '计算并输出轮廓系数', '各簇样本数分布相对均衡（无过小簇）', '输出每簇的R/F/M均值对比表', '为每个簇赋予业务标签并解释'],
    dataDictionary: [
      { column: 'customer_id', meaning: '客户唯一标识', dirtyFeatures: '无', dataType: 'string', example: 'CUST-8848' },
      { column: 'Recency', meaning: '最近消费间隔（天）', dirtyFeatures: '无', dataType: 'int', example: '15' },
      { column: 'Frequency', meaning: '消费频率（订单数）', dirtyFeatures: '无', dataType: 'int', example: '8' },
      { column: 'Monetary', meaning: '累计消费金额', dirtyFeatures: '无', dataType: 'float', example: '5680.50' },
      { column: 'R_Score', meaning: 'Recency评分（1-4）', dirtyFeatures: '无', dataType: 'int', example: '4' },
      { column: 'F_Score', meaning: 'Frequency评分（1-4）', dirtyFeatures: '无', dataType: 'int', example: '3' },
      { column: 'M_Score', meaning: 'Monetary评分（1-4）', dirtyFeatures: '无', dataType: 'int', example: '3' }
    ]
  },
  project_6: {
    difficulty: '中级',
    estimatedTime: '45-60分钟',
    prerequisites: [
      '掌握 Pandas 时间序列索引操作',
      '理解 resample 和 rolling 的基本概念',
      '了解标准差和异常值检测原理',
      '熟悉 datetime 类型和时区处理'
    ],
    learningPath: ['时间索引设置', '小时重采样汇总', '移动平均计算', '标准差与阈值', '异常点标注'],
    estimatedTimePerStep: ['5-8分钟', '10-15分钟', '10-15分钟', '8-12分钟', '8-12分钟'],
    commonPitfalls: [
      'resample前未将时间列设为索引',
      'resample后忘记使用聚合函数（sum/mean）',
      'rolling窗口大小设置不合理导致边界效应',
      '使用未来数据计算当前点的移动平均（数据泄露）',
      '阈值倍数设置过严或过松（通常2-3倍标准差）',
      '未处理缺失时段（如凌晨无订单）导致异常判断错误',
      '将正常促销峰值误判为异常'
    ],
    objectives: [
      {
        id: '1',
        text: '将时间列设为索引并使用 resample 按小时汇总订单额',
        description: '学习将时间列转换为DatetimeIndex并设为索引，使用resample按小时频率聚合订单金额，处理时间序列数据的重采样。',
        example: 'df.set_index("timestamp").resample("H")["amount"].sum() 将订单按小时汇总为GMV。',
        keyConcepts: ['DatetimeIndex', 'resample', '频率偏移字符串', '聚合函数', '时间重采样'],
        practicalTips: ['确保时间列已转为datetime类型', 'resample前必须设索引', '使用closed和label参数控制区间边界', '缺失时段会自动填充NaN']
      },
      {
        id: '2',
        text: '使用 rolling 计算移动平均值与标准差',
        description: '学习使用rolling滑动窗口计算移动平均和移动标准差，用于建立动态基线和波动范围。',
        example: 'rolling(window=24).mean() 计算过去24小时的移动平均，捕捉日内趋势。',
        keyConcepts: ['window参数控制窗口大小', 'center参数控制窗口对齐', 'min_periods处理边界'],
        practicalTips: ['窗口大小通常取24（一天）或168（一周）', '移动平均用于平滑短期波动', '移动标准差衡量波动幅度']
      },
      {
        id: '3',
        text: '基于均值±N倍标准差定义异常阈值',
        description: '学习使用统计方法定义异常阈值，将超出均值±2或3倍标准差的点标记为异常。',
        example: 'upper = mean + 2*std; lower = mean - 2*std; 超出此范围的点为异常。',
        keyConcepts: ['3-sigma原则', '异常阈值', '统计边界', '动态基线'],
        practicalTips: ['通常使用2倍标准差', '可结合业务知识调整倍数', '注意极端异常对均值和标准差的影响']
      },
      {
        id: '4',
        text: '标注异常时间点并区分"突刺"与"断崖"',
        description: '学习将检测到的异常点进行分类标注：高于上限为"突刺"（可能刷单或促销），低于下限为"断崖"（可能系统故障或竞品活动）。',
        example: '某小时GMV突然为平时的3倍→标注"突刺"；某小时GMV降为0→标注"断崖"。',
        keyConcepts: ['异常分类', '突刺检测', '断崖检测', '业务标注'],
        practicalTips: ['结合业务日历排除已知促销', '断崖需优先排查技术故障', '突刺需排查刷单或爆款']
      }
    ],
    knowledgePoints: [
      {
        id: '1',
        title: '时间序列重采样',
        level: 0,
        description: '将时间序列数据从一个频率转换到另一个频率的过程',
        example: '将分钟级数据resample为小时级：df.resample("H").sum()',
        keyPoints: ['降采样：高频到低频（如分钟→小时）', '升采样：低频到高频', '需要配合聚合函数'],
        commonMistakes: ['resample后忘记聚合', '频率字符串写错', '未处理时区']
      },
      {
        id: '1.1',
        title: 'resample方法',
        level: 1,
        parentId: '1',
        description: 'Pandas中用于时间序列重采样的核心方法',
        example: 'df.resample("H", closed="left", label="left").sum()',
        keyPoints: ['第一个参数是频率字符串', 'closed控制区间闭合端', 'label控制标签位置', '返回Resampler对象需聚合'],
        commonMistakes: ['忘记调用聚合函数', 'closed/label参数理解错误', '频率字符串大小写错误']
      },
      {
        id: '1.2',
        title: '常用频率字符串',
        level: 1,
        parentId: '1',
        description: 'Pandas时间序列中常用的频率别名',
        example: '"H"=小时, "D"=天, "W"=周, "M"=月末, "T"=分钟',
        keyPoints: ['H:每小时', 'D:每天', 'W-MON:每周一', 'MS:月初', 'Q:季末'],
        commonMistakes: ['混淆M（月末）和MS（月初）', '大小写不敏感但建议大写', '复合频率如"2H"表示每2小时']
      },
      {
        id: '2',
        title: '移动窗口计算',
        level: 0,
        description: '在滑动的时间窗口上进行统计计算，用于平滑和趋势分析',
        example: 'df.rolling(window=24).mean() 计算24小时移动平均',
        keyPoints: ['window定义窗口大小', '支持多种聚合函数', '边界处理策略', '与expanding的区别'],
        commonMistakes: ['窗口大小设置不当', '未处理边界NaN', '与resample混淆']
      },
      {
        id: '2.1',
        title: 'rolling方法',
        level: 1,
        parentId: '2',
        description: '创建固定大小的滑动窗口进行计算',
        example: 'df["amount"].rolling(window=24, min_periods=1).mean()',
        keyPoints: ['window:窗口大小', 'min_periods:最小非NaN值数', 'center:窗口居中', '支持mean/std/sum等'],
        commonMistakes: ['min_periods未设置导致边界大量NaN', '窗口大小超过数据长度', '未理解center参数']
      },
      {
        id: '2.2',
        title: '移动平均与移动标准差',
        level: 1,
        parentId: '2',
        description: '最常用的移动窗口统计量，用于建立动态基线',
        example: 'ma = df.rolling(24).mean(); mstd = df.rolling(24).std()',
        keyPoints: ['移动平均平滑短期波动', '移动标准差衡量波动范围', '两者结合定义正常区间'],
        commonMistakes: ['窗口太小导致过于敏感', '窗口太大导致滞后', '未考虑周期性']
      },
      {
        id: '3',
        title: '异常检测方法',
        level: 0,
        description: '识别数据中偏离正常模式的观测值的技术',
        example: '超出均值±3倍标准差的点标记为异常',
        keyPoints: ['统计方法：3-sigma、IQR', '机器学习方法：Isolation Forest', '业务规则方法'],
        commonMistakes: ['阈值过严导致漏报', '阈值过松导致误报', '未考虑业务周期性']
      },
      {
        id: '3.1',
        title: '基于统计阈值的异常检测',
        level: 1,
        parentId: '3',
        description: '使用统计指标（均值、标准差）定义正常范围，超出即为异常',
        example: 'anomaly = (df["value"] > mean + 2*std) | (df["value"] < mean - 2*std)',
        keyPoints: ['假设数据近似正态分布', '2-sigma覆盖95%', '3-sigma覆盖99.7%', '简单有效'],
        commonMistakes: ['数据非正态时效果差', '异常值过多影响均值和标准差', '未考虑趋势性']
      },
      {
        id: '3.2',
        title: '动态阈值与业务规则',
        level: 1,
        parentId: '3',
        description: '结合移动统计量和业务知识设定自适应异常阈值',
        example: '使用滚动7天均值±2倍滚动标准差作为动态阈值',
        keyPoints: ['阈值随时间变化', '适应趋势和季节性', '结合业务日历', '减少静态阈值的误报'],
        commonMistakes: ['使用全局均值而非移动均值', '忽略已知促销活动', '未区分突刺和断崖']
      },
      {
        id: '4',
        title: '时间序列数据预处理',
        level: 0,
        description: '为时间序列分析准备数据的关键步骤',
        example: 'df["timestamp"] = pd.to_datetime(df["timestamp"]); df.set_index("timestamp", inplace=True)',
        keyPoints: ['转为datetime类型', '设为索引', '排序', '处理时区', '处理缺失值'],
        commonMistakes: ['未设为索引直接resample', '时间未排序', '时区不一致']
      }
    ],
    story: '某电商平台的技术运维团队每天早上都会收到前一天的GMV日报。某天早上，值班工程师发现昨日下午3点的GMV突然暴跌至几乎为0，持续了一个小时后才恢复正常。由于发现不及时，已经造成了大量用户投诉和订单流失。技术总监要求建立一套实时异常检测机制：将订单流水按小时重采样汇总，计算过去7天同一时段的移动平均和移动标准差作为动态基线，当某小时的GMV超出基线±2倍标准差时自动触发告警，并区分是"突刺"（GMV异常高，可能是刷单或系统重复记账）还是"断崖"（GMV异常低，可能是支付故障或系统宕机）。数据分析师小陈接下了这个任务，需要使用Pandas的resample和rolling功能实现这套检测逻辑。',
    task: '将订单流水数据按小时重采样汇总GMV，计算24小时移动平均和移动标准差，定义均值±2倍标准差的异常阈值，找出所有异常时间点并标注为"突刺"或"断崖"。',
    businessContext: '对于电商平台而言，GMV（成交总额）是最核心的业务指标之一。GMV的异常波动可能意味着系统故障（支付通道中断、服务器宕机）、运营事故（优惠券配置错误、价格设置异常）、或外部竞争（竞品大促、负面舆情）。传统的固定阈值告警（如GMV<100万报警）无法适应业务的自然增长和周期性波动（如周末GMV通常高于工作日）。基于移动平均和移动标准差的动态阈值方法，能够自适应业务趋势，在"双11"等大促期间自动提高阈值避免误报，在平日保持敏感度及时发现异常，是构建智能运维监控体系的核心能力。',
    stakeholders: ['技术运维工程师', '数据分析师', '业务运营经理', '风控团队', '客服主管'],
    keyChallenges: ['业务存在明显的日内和周内周期性，简单全局均值不适用', '大促期间GMV基数高，阈值需要动态调整', '凌晨时段订单量少，小幅波动可能触发误报', '需要区分正常促销和真正的异常', '系统短暂抖动 vs 持续性故障的判断', '异常检测的实时性要求'],
    successCriteria: ['成功按小时重采样汇总GMV', '正确计算24小时移动平均和移动标准差', '定义并应用均值±2倍标准差阈值', '准确识别异常时间点', '正确标注"突刺"和"断崖"', '输出异常时间段及偏离幅度'],
    dataDictionary: [
      { column: 'transaction_id', meaning: '交易流水号', dirtyFeatures: '无', dataType: 'string', example: 'TXN-20231015-001234' },
      { column: 'timestamp', meaning: '交易时间戳（精确到秒）', dirtyFeatures: '无', dataType: 'datetime', example: '2023-10-15 14:32:18' },
      { column: 'amount', meaning: '订单金额', dirtyFeatures: '存在0值和负值（退款）', dataType: 'float', example: '299.00' },
      { column: 'order_status', meaning: '订单状态', dirtyFeatures: '包含success/failed/refunded/pending', dataType: 'string', example: 'success' },
      { column: 'payment_method', meaning: '支付方式', dirtyFeatures: '无', dataType: 'string', example: 'alipay' },
      { column: 'user_id', meaning: '用户标识', dirtyFeatures: '无', dataType: 'string', example: 'USER-556677' },
      { column: 'category', meaning: '商品品类', dirtyFeatures: '无', dataType: 'string', example: 'electronics' }
    ]
  },
  project_7: {
    difficulty: '高级',
    estimatedTime: '60-90分钟',
    prerequisites: [
      '掌握 Pandas merge 与 join 基础',
      '理解时间序列数据与 datetime 类型',
      '熟悉 groupby 与聚合操作',
      '了解广告归因的基本概念'
    ],
    learningPath: ['时间匹配', '归因处理', '转化漏斗'],
    estimatedTimePerStep: ['20-30分钟', '20-30分钟', '20-30分钟'],
    commonPitfalls: [
      'merge_asof 未按时间排序导致匹配错误',
      '未处理同一订单对应多个点击的重复归因',
      'direction 参数设置错误导致归因偏差',
      '忽略时区差异导致跨天匹配异常',
      '未对渠道名称做标准化导致 crosstab 结果分散'
    ],
    objectives: [
      {
        id: '1',
        text: '掌握 pd.merge_asof 进行时间非精确匹配',
        description: '学习使用 merge_asof 将点击流数据与订单数据按时间戳进行非等值连接，实现"最后一次点击归因"模型中的时间匹配逻辑。',
        example: '将点击记录表（click_time, channel）与订单表（order_time, amount）按用户ID分组后，使用 merge_asof 找到每笔订单之前最近的一次点击。',
        keyConcepts: ['merge_asof', '非等值连接', '时间窗口匹配', 'direction参数'],
        practicalTips: ['必须预先按 on 列排序', '合理设置 tolerance 控制匹配窗口', '使用 direction="backward" 实现最后点击归因', '注意处理毫秒级时间戳精度']
      },
      {
        id: '2',
        text: '处理一对多关系并实现去重归因',
        description: '学习处理 merge_asof 匹配后产生的一对多关系，确保每个订单只归因给最近的一次点击渠道。',
        example: '当同一用户在同一渠道连续点击多次后下单，需要确保订单只归因给时间上最近的那一次点击，而非产生重复记录。',
        keyConcepts: ['一对多去重', 'groupby + first/last', '归因窗口', '重复值处理'],
        practicalTips: ['使用 groupby + first() 取最近匹配', '检查匹配后的数据行数是否异常增加', '验证归因结果的唯一性约束', '记录被丢弃的重复匹配用于审计']
      },
      {
        id: '3',
        text: '使用 crosstab 构建渠道转化漏斗与 ROI 分析',
        description: '学习使用 pd.crosstab 统计各广告渠道的点击量、订单量、转化金额，计算转化率与 ROI。',
        example: '生成交叉表：行索引为渠道名称（channel），列包含点击次数、订单数、转化金额、转化率（订单数/点击次数）、ROI（转化金额/广告花费）。',
        keyConcepts: ['pd.crosstab', '转化率计算', 'ROI分析', '漏斗统计'],
        practicalTips: ['先确保渠道名称已标准化', '使用 margins=True 查看总计', '注意处理除零错误', '将结果按转化金额降序排列便于洞察']
      }
    ],
    knowledgePoints: [
      {
        id: '1',
        title: '广告归因分析',
        level: 0,
        description: '将用户转化行为（如下单）回溯到触发该行为的广告渠道，用于评估各渠道价值',
        example: '用户先点击了百度广告，又点击了抖音广告，最后下单。按"最后点击归因"模型，该订单归因给抖音。',
        keyPoints: ['归因模型决定分配逻辑', '最后点击是最常用模型', '时间窗口限制归因范围'],
        commonMistakes: ['混淆首次点击与最后点击归因', '忽略归因时间窗口', '未处理直接访问流量']
      },
      {
        id: '1.1',
        title: '最后点击归因模型',
        level: 1,
        parentId: '1',
        description: '将转化功劳全部分配给用户下单前最后一次接触的广告渠道',
        example: '用户点击路径：百度 → 抖音 → 直接访问 → 下单。最后点击归因将订单全部分配给"直接访问"。',
        keyPoints: ['简单直观易于实现', '可能低估早期渠道价值', '适合短决策周期业务'],
        commonMistakes: ['未考虑直接访问的特殊处理', '将自然流量与付费流量混为一谈']
      },
      {
        id: '1.2',
        title: '归因时间窗口',
        level: 1,
        parentId: '1',
        description: '限定点击发生后多长时间内的转化才算有效归因',
        example: '设置7天归因窗口：用户点击广告后7天内下单才归因给该渠道，超过7天则不算。',
        keyPoints: ['窗口长短影响归因结果', '常见窗口：1天、7天、30天', '需与业务部门协商确定'],
        commonMistakes: ['窗口设置过宽导致归因失真', '不同渠道使用相同窗口不合理']
      },
      {
        id: '2',
        title: '非等值连接',
        level: 0,
        description: '基于范围条件而非精确相等条件进行表连接',
        example: '将订单与最近的点击匹配：订单时间 >= 点击时间，且点击时间是订单时间之前最近的一次。',
        keyPoints: ['适用于时间序列匹配', 'merge_asof 是专用工具', '比 merge + 条件筛选更高效'],
        commonMistakes: ['混淆等值连接与非等值连接场景', '未理解 direction 参数含义']
      },
      {
        id: '2.1',
        title: 'pd.merge_asof',
        level: 1,
        parentId: '2',
        description: 'Pandas 提供的基于最近键值匹配的合并函数，专门用于时间序列数据',
        example: 'pd.merge_asof(orders, clicks, on="timestamp", by="user_id", direction="backward")',
        keyPoints: ['on 参数指定匹配列（必须排序）', 'by 参数指定分组列', 'direction 控制匹配方向'],
        commonMistakes: ['未预先排序导致结果错误', 'by 参数遗漏导致跨用户匹配', 'direction 默认 backward 未确认是否符合业务']
      },
      {
        id: '2.2',
        title: '匹配方向与容差',
        level: 1,
        parentId: '2',
        description: '控制 merge_asof 的匹配方向和时间容差，精确控制归因逻辑',
        example: 'direction="backward" 匹配小于等于目标值的最近键；tolerance=pd.Timedelta("7D") 限制只匹配7天内的点击。',
        keyPoints: ['backward: 向前找最近', 'forward: 向后找最近', 'nearest: 双向找最近', 'tolerance 限制匹配距离'],
        commonMistakes: ['tolerance 单位设置错误', 'nearest 方向在归因场景中很少使用', '未处理无匹配结果产生的 NaN']
      },
      {
        id: '3',
        title: '转化漏斗分析',
        level: 0,
        description: '统计用户从广告曝光/点击到最终转化的各环节数据，评估渠道效率',
        example: '百度渠道：1000次点击 → 200次加购 → 50笔订单 → 转化率 5%',
        keyPoints: ['漏斗各环节需明确定义', '转化率 = 下一环节 / 上一环节', 'ROI = 收益 / 成本'],
        commonMistakes: ['漏斗环节定义不清晰', '将点击率与转化率混淆', 'ROI 计算未扣除成本']
      },
      {
        id: '3.1',
        title: 'pd.crosstab 统计',
        level: 1,
        parentId: '3',
        description: '使用交叉表统计各维度的频数或聚合值',
        example: 'pd.crosstab(df["channel"], df["is_converted"], values=df["amount"], aggfunc="sum")',
        keyPoints: ['可指定 values 和 aggfunc', 'margins 参数添加总计', '结果可直接用于可视化'],
        commonMistakes: ['values 列包含 NaN 未处理', 'aggfunc 与数据类型不匹配', '行列参数顺序颠倒']
      },
      {
        id: '4',
        title: '数据去重与唯一性约束',
        level: 0,
        description: '确保归因结果中每个订单只出现一次，避免重复计算',
        example: '使用 df.drop_duplicates(subset=["order_id"], keep="first") 保留每个订单的最近点击归因。',
        keyPoints: ['去重前确认排序逻辑', 'keep 参数决定保留策略', '检查去重前后的行数变化'],
        commonMistakes: ['未按时间排序就去重', '去重字段选择不当', '忽略去重导致的数据丢失']
      }
    ],
    story: '某电商公司市场部投放了百度、抖音、微信、小红书等多个渠道的广告。运营总监发现各渠道后台显示的转化数据加起来远大于实际订单量，怀疑存在重复归因。数据分析师小李接到任务：需要将广告点击日志（包含用户ID、点击时间、渠道名称）与订单数据（包含用户ID、下单时间、订单金额）进行匹配，按照"最后一次点击归因"模型，准确计算每个渠道的真实贡献。难点在于点击和订单的时间戳并不完全相等，且一个用户可能在多个渠道多次点击后才下单，需要找到每笔订单之前最近的一次点击作为归因来源。',
    task: '使用 merge_asof 将点击流与订单按时间匹配，处理一对多关系确保每个订单只归因一次，最后用 crosstab 统计各渠道的点击量、订单量、转化金额和 ROI。',
    businessContext: '广告投放是电商公司最大的成本支出之一，准确评估各渠道 ROI 是优化预算分配的核心依据。由于各渠道后台独立统计转化，往往存在重复计算（一个订单被多个渠道声称），导致决策偏差。通过建立统一的归因分析体系，能够客观衡量每个渠道的真实贡献，将预算从低效渠道转移到高效渠道，提升整体营销 ROI。',
    stakeholders: ['市场投放团队', '运营总监', '财务部门', '数据分析师', '外部广告代理商'],
    keyChallenges: ['点击与订单时间戳不完全匹配', '同一用户多渠道点击的归因冲突', '渠道名称不统一（如"抖音"与"Douyin"）', '跨天点击与下单的窗口界定', '直接访问流量的归因处理'],
    successCriteria: ['每笔订单成功归因到一个渠道', '无重复归因（订单ID唯一）', '各渠道转化率计算正确', 'ROI 排名与业务直觉基本吻合'],
    dataDictionary: [
      { column: 'user_id', meaning: '用户唯一标识', dirtyFeatures: '部分匿名用户为null', dataType: 'string', example: 'U_123456' },
      { column: 'click_time', meaning: '广告点击时间戳', dirtyFeatures: '含毫秒精度，部分缺失', dataType: 'datetime', example: '2024-01-15 14:23:56.789' },
      { column: 'channel', meaning: '广告渠道名称', dirtyFeatures: '大小写混用，存在别名', dataType: 'string', example: 'douyin / 抖音' },
      { column: 'ad_cost', meaning: '该次点击对应的广告花费', dirtyFeatures: '部分为0（自然流量）', dataType: 'float', example: '2.50' },
      { column: 'order_time', meaning: '订单创建时间戳', dirtyFeatures: '部分订单无对应点击', dataType: 'datetime', example: '2024-01-15 14:45:12.345' },
      { column: 'order_id', meaning: '订单唯一编号', dirtyFeatures: '无', dataType: 'string', example: 'ORD_789012' },
      { column: 'order_amount', meaning: '订单实付金额', dirtyFeatures: '含运费，需区分', dataType: 'float', example: '299.00' }
    ]
  },
  project_8: {
    difficulty: '高级',
    estimatedTime: '60-90分钟',
    prerequisites: [
      '掌握 Pandas 字符串操作（str 访问器）',
      '熟悉正则表达式基础语法',
      '了解中文分词的基本概念',
      '掌握 explode 与列表列处理'
    ],
    learningPath: ['文本清洗', '分词处理', '空值处理'],
    estimatedTimePerStep: ['20-30分钟', '20-30分钟', '15-20分钟'],
    commonPitfalls: [
      '正则表达式未设置 regex=True',
      'HTML 标签清洗不彻底（如自闭合标签）',
      '表情符号 Unicode 范围覆盖不全',
      '分词后未处理停用词',
      '空列表与 NaN 的语义混淆'
    ],
    objectives: [
      {
        id: '1',
        text: '使用正则表达式清洗评论文本，去除 HTML 标签和表情符号',
        description: '学习使用 str.replace 配合正则表达式去除评论中的 HTML 标签（如 <br>、<div>）、URL 链接、以及 Unicode 表情符号，保留纯文本内容。',
        example: '将 "<div>商品很好😊！</div> 详情见 https://example.com" 清洗为 "商品很好！"。',
        keyConcepts: ['正则表达式', 'HTML标签清洗', '表情符号过滤', 'URL去除'],
        practicalTips: ['使用 r"<[^>]*>" 匹配 HTML 标签', '表情符号可用 Unicode 范围过滤', '分步清洗：先去HTML→去URL→去表情', '保留清洗前后的文本长度用于质量评估']
      },
      {
        id: '2',
        text: '将评论文本切分为词列表并进行停用词过滤',
        description: '学习使用 str.split() 或正则分词将清洗后的文本切分为词列表，并过滤常见停用词（如"的"、"了"、"是"等）。',
        example: '将 "这个商品的质量非常好" 切分为 ["商品", "质量", "非常", "好"]，过滤停用词 "这个"、"的"。',
        keyConcepts: ['中文分词', '停用词过滤', 'str.split', '列表推导式'],
        practicalTips: ['中文按字或按词分需根据场景选择', '停用词表应覆盖业务常见词', '分词后检查空字符串并过滤', '考虑保留情感词和否定词']
      },
      {
        id: '3',
        text: '处理列表列的 NaN 填充与 explode 展开',
        description: '学习处理分词后产生的列表列，将 NaN 填充为空列表，使用 explode 展开为长格式以便后续词频统计。',
        example: '将分词列 [ ["商品", "好"], NaN, ["质量", "不错"] ] 填充空列表后 explode 展开为每词一行的长格式数据。',
        keyConcepts: ['fillna', '空列表填充', 'explode', '长宽格式转换'],
        practicalTips: ['NaN 填充空列表避免 explode 报错', 'explode 前确认列中元素为列表类型', '展开后删除空字符串行', '结合 value_counts 进行词频统计']
      }
    ],
    knowledgePoints: [
      {
        id: '1',
        title: '文本数据清洗',
        level: 0,
        description: '对非结构化文本数据进行预处理，去除噪声信息，保留有价值的文本内容',
        example: '电商评论中常包含 HTML 标签、URL、表情符号等噪声，需要清洗后才能用于 NLP 分析。',
        keyPoints: ['清洗是 NLP 的前置步骤', '不同数据源噪声类型不同', '清洗规则需可复用可维护'],
        commonMistakes: ['过度清洗丢失语义信息', '清洗规则未覆盖所有噪声类型', '未保留清洗日志']
      },
      {
        id: '1.1',
        title: 'HTML 标签去除',
        level: 1,
        parentId: '1',
        description: '使用正则表达式匹配并去除 HTML/XML 标签',
        example: 'str.replace(r"<[^>]*>", "", regex=True) 可去除 <div>、<br/>、<img src="x"/> 等标签。',
        keyPoints: ['<[^>]*> 匹配标准标签', '注意自闭合标签', 'script/style 标签内内容也需去除'],
        commonMistakes: ['正则未处理标签内属性', '标签跨行导致匹配失败', '使用 .* 贪婪匹配导致过度删除']
      },
      {
        id: '1.2',
        title: '表情符号与特殊字符过滤',
        level: 1,
        parentId: '1',
        description: '去除 Unicode 表情符号、零宽字符、以及无意义的特殊符号',
        example: '过滤 😊、👍、🎉 等表情符号，以及 \\u200b（零宽空格）等不可见字符。',
        keyPoints: ['表情符号主要在 Unicode U+1F300 以上范围', '零宽字符影响文本匹配', '保留有意义的标点符号'],
        commonMistakes: ['正则范围设置错误导致误删汉字', '未处理全角符号', '忽略新 emoji 的 Unicode 扩展区']
      },
      {
        id: '1.3',
        title: 'URL 与数字处理',
        level: 1,
        parentId: '1',
        description: '去除或替换文本中的 URL 链接和数字串',
        example: '将 "访问 https://shop.com 购买，价格只要199元" 中的 URL 和数字替换为占位符或删除。',
        keyPoints: ['URL 正则：https?://\\S+', '数字是否保留取决于分析目标', '电话号码、订单号需特殊处理'],
        commonMistakes: ['URL 正则匹配不完整', '误删有意义的数字（如评分）', '未处理 www 开头的无协议链接']
      },
      {
        id: '2',
        title: '中文分词处理',
        level: 0,
        description: '将连续的中文文本切分为有意义的词语序列',
        example: '"我爱北京天安门" → ["我", "爱", "北京", "天安门"] 或按字切分。',
        keyPoints: ['中文无空格分隔需主动切分', '按字切分简单但丢失词义', '按词切分需词典支持'],
        commonMistakes: ['未考虑业务领域专有名词', '分词粒度选择不当', '未处理英文混合文本']
      },
      {
        id: '2.1',
        title: '基于空格/正则的分词',
        level: 1,
        parentId: '2',
        description: '使用 str.split() 或正则表达式进行简单分词，适用于已清洗的短文本',
        example: 'str.split() 按空格分词（适合英文）；str.findall(r"[\\u4e00-\\u9fa5]") 按字提取中文。',
        keyPoints: ['str.split 默认按空白字符分割', '正则分词可控粒度', '适合快速原型验证'],
        commonMistakes: ['未处理连续空格', '中文按空格分词无效', '未过滤单字词']
      },
      {
        id: '2.2',
        title: '停用词过滤',
        level: 1,
        parentId: '2',
        description: '去除高频但无实际意义的词语，减少噪声',
        example: '停用词表：["的", "了", "是", "我", "有", "和", "就", "不", "人", "都", "一", "一个", "上", "也", "很", "到", "说", "要", "去", "你", "会", "着", "没有", "看", "好", "自己", "这"]',
        keyPoints: ['停用词表需根据业务定制', '否定词（不、没）需谨慎过滤', '领域专用停用词需补充'],
        commonMistakes: ['停用词表过大丢失关键信息', '未区分通用停用词和领域停用词', '过滤否定词导致情感反转丢失']
      },
      {
        id: '3',
        title: '列表列处理',
        level: 0,
        description: 'DataFrame 列中存储列表对象时的特殊处理方法',
        example: '分词结果存储为列表列，如 ["商品", "质量", "好"]，需要 explode 展开或聚合统计。',
        keyPoints: ['列表列无法直接进行数值计算', 'explode 可将列表展开为多行', 'agg 可将列表聚合为统计特征'],
        commonMistakes: ['直接对列表列使用 value_counts', '未处理 NaN 导致 explode 失败', '忘记重置索引']
      },
      {
        id: '3.1',
        title: 'explode 展开操作',
        level: 1,
        parentId: '3',
        description: '将列表列中的每个元素展开为单独的行',
        example: 'df.explode("words") 将 ["a", "b"] 展开为两行，每行一个单词。',
        keyPoints: ['保持其他列值不变', '空列表展开后产生空行需删除', '可指定 ignore_index 重置索引'],
        commonMistakes: ['列中包含非列表元素', '展开后未删除 NaN 行', '未注意内存膨胀问题']
      }
    ],
    story: '某电商平台的 NLP 团队正在训练一个评论情感分析模型，用于自动识别用户差评并及时预警。然而，从数据库导出的原始评论数据质量极差：用户从其他平台复制来的评论带有大量 HTML 标签（如 <br>、<div>），评论区充斥着 emoji 表情符号和 URL 链接，还有大量无意义的特殊字符。数据分析师小王需要将 10 万条评论清洗为干净的词列表，作为模型训练的标准输入。她面临的挑战是：HTML 标签形式多样（有的带属性、有的自闭合），表情符号覆盖了多个 Unicode 区块，且清洗后的文本需要切词并过滤停用词，最终展开为适合模型训练的长格式数据。',
    task: '清洗评论文本去除 HTML 标签、表情符号和 URL，将文本切分为词列表并过滤停用词，处理空值后使用 explode 展开为长格式。',
    businessContext: '用户评论是洞察商品质量和用户体验的宝贵数据源。通过 NLP 情感分析模型自动处理海量评论，可以实时监控商品口碑、识别潜在质量问题、辅助客服优先级排序。然而，原始评论数据充满噪声，直接输入模型会导致训练效果极差。高质量的文本清洗和分词预处理是 NLP 项目成功的基础，直接影响模型的准确率和召回率。',
    stakeholders: ['NLP算法工程师', '产品经理', '客服团队', '品控部门', '数据分析师'],
    keyChallenges: ['HTML标签形式多样难以完全匹配', '表情符号Unicode范围广泛', '中文分词粒度难以统一', '停用词表需要业务定制', '列表列的NaN处理复杂'],
    successCriteria: ['HTML标签去除率>99%', '表情符号完全清除', '每条评论成功切分为词列表', '停用词过滤后保留核心语义', 'explode展开后数据格式正确'],
    dataDictionary: [
      { column: 'review_id', meaning: '评论唯一编号', dirtyFeatures: '无', dataType: 'string', example: 'REV_10001' },
      { column: 'product_id', meaning: '商品编号', dirtyFeatures: '部分缺失', dataType: 'string', example: 'SKU_A123' },
      { column: 'user_id', meaning: '用户编号', dirtyFeatures: '匿名用户为null', dataType: 'string', example: 'U_5678' },
      { column: 'rating', meaning: '用户评分1-5星', dirtyFeatures: '部分缺失', dataType: 'int', example: '4' },
      { column: 'review_text', meaning: '评论原始文本', dirtyFeatures: '含HTML标签、emoji、URL、特殊字符', dataType: 'string', example: '<div>商品很好😊！</div> https://t.cn/xxx' },
      { column: 'review_time', meaning: '评论提交时间', dirtyFeatures: '时区不统一', dataType: 'datetime', example: '2024-01-15 09:30:00' },
      { column: 'is_anonymous', meaning: '是否匿名评论', dirtyFeatures: '布尔值与0/1混用', dataType: 'bool', example: 'True' }
    ]
  },
  project_9: {
    difficulty: '高级',
    estimatedTime: '60-90分钟',
    prerequisites: [
      '掌握 groupby 与聚合操作',
      '熟悉 sort_values 排序',
      '理解 cumsum 累计计算',
      '了解 pd.cut / pd.qcut 分箱'
    ],
    learningPath: ['计算销售额', '累计占比', '商品分类'],
    estimatedTimePerStep: ['15-20分钟', '20-30分钟', '20-30分钟'],
    commonPitfalls: [
      '未按销售额降序排列直接计算 cumsum',
      '累计占比计算时分母使用了错误总数',
      'pd.cut 的 bins 边界设置不当导致分类错误',
      '未处理销售额为0或负数的商品',
      '分类阈值与业务定义不一致'
    ],
    objectives: [
      {
        id: '1',
        text: '计算单品销售额并降序排列',
        description: '学习使用 groupby 按商品聚合计算销售总额，使用 sort_values 按销售额降序排列，为后续帕累托分析做准备。',
        example: 'df.groupby("product_name")["amount"].sum().sort_values(ascending=False) 得到按销售额排名的商品列表。',
        keyConcepts: ['groupby聚合', 'sum求和', 'sort_values排序', 'Series操作'],
        practicalTips: ['先检查 amount 列是否有负值（退货）', '聚合结果重置索引便于后续操作', '保留商品名称作为索引或列', '验证总销售额与原始数据一致']
      },
      {
        id: '2',
        text: '计算累计销售额占比',
        description: '学习使用 cumsum 计算累计销售额，并除以总销售额得到累计占比，识别贡献 80% 销售额的关键商品。',
        example: '累计占比 = 累计销售额 / 总销售额。前 N 个商品累计占比 >= 80% 时，这些商品即为 A 类商品。',
        keyConcepts: ['cumsum累计求和', '累计百分比', '帕累托法则', '80/20原则'],
        practicalTips: ['确保数据已按销售额降序', '总销售额使用 sum() 计算并缓存', '累计占比使用 round(4) 控制精度', '标记累计占比达到 80% 的切分点']
      },
      {
        id: '3',
        text: '使用 pd.cut 按累计占比将商品分为 ABC 三类',
        description: '学习使用 pd.cut 根据累计占比阈值将商品分为 A（核心，累计 0-80%）、B（重要，累计 80-95%）、C（一般，累计 95-100%）三类。',
        example: '使用 pd.cut(cum_pct, bins=[0, 0.8, 0.95, 1.0], labels=["A", "B", "C"]) 实现分类。',
        keyConcepts: ['pd.cut分箱', 'ABC分类法', '阈值设定', '分类标签'],
        practicalTips: ['阈值需与业务部门确认', '处理边界值（恰好 80%）的归属', '分类后统计各类商品数量和销售额占比', '可视化累计占比曲线验证分类合理性']
      }
    ],
    knowledgePoints: [
      {
        id: '1',
        title: '帕累托分析（ABC分析）',
        level: 0,
        description: '基于帕累托法则（80/20原则）对商品/客户按贡献度分层，聚焦关键少数',
        example: '通常 20% 的商品贡献 80% 的销售额，这些商品被归为 A 类重点管理。',
        keyPoints: ['A类：核心，约贡献70-80%', 'B类：重要，约贡献15-20%', 'C类：一般，约贡献5-10%', '分层管理资源分配'],
        commonMistakes: ['阈值一刀切未考虑业务差异', '忽视长尾商品的战略价值', '仅看销售额忽略利润贡献']
      },
      {
        id: '1.1',
        title: '累计占比计算',
        level: 1,
        parentId: '1',
        description: '将数据排序后计算逐项累计值占总体的比例',
        example: '商品按销售额降序排列后，cumsum() / total 得到累计占比曲线。',
        keyPoints: ['必须先排序', 'cumsum 保持 Series 形状', '总和对齐用于除法', '结果在 0-1 之间'],
        commonMistakes: ['未排序直接 cumsum', '分母计算错误', '忽略 NaN 值', '精度问题导致边界判断错误']
      },
      {
        id: '1.2',
        title: 'ABC 分类阈值',
        level: 1,
        parentId: '1',
        description: '根据累计占比将商品分为 A、B、C 三类的标准设定',
        example: '经典阈值：A类（0-80%）、B类（80-95%）、C类（95-100%），可根据业务调整。',
        keyPoints: ['阈值非固定，需业务确认', '不同品类阈值可能不同', 'A类商品应重点监控库存', 'C类商品可考虑淘汰或促销'],
        commonMistakes: ['使用固定阈值不考虑行业差异', '阈值过于严格导致 A 类过多', '未定期重新计算分类']
      },
      {
        id: '2',
        title: '分组聚合统计',
        level: 0,
        description: '使用 groupby 对数据进行分组后计算聚合指标',
        example: 'df.groupby("product")["sales"].sum() 计算每个商品的总销售额。',
        keyPoints: ['groupby 指定分组列', 'agg 可指定多个聚合函数', '结果可重置索引'],
        commonMistakes: ['分组列选择错误', '聚合列包含非数值数据', '忘记处理分组键缺失值']
      },
      {
        id: '2.1',
        title: 'groupby + sum 计算总额',
        level: 1,
        parentId: '2',
        description: '按商品分组后求和计算单品销售额',
        example: 'df.groupby("product_name", as_index=False)["amount"].sum()',
        keyPoints: ['as_index=False 保留为列', 'sum 自动忽略 NaN', '可配合 sort_values 排序'],
        commonMistakes: ['as_index=True 导致索引操作复杂', '未处理负值（退货）', '分组列大小写不一致']
      },
      {
        id: '3',
        title: '数据排序',
        level: 0,
        description: '使用 sort_values 按指定列排序数据',
        example: 'df.sort_values("amount", ascending=False) 按金额降序排列。',
        keyPoints: ['ascending 控制升降序', '可多列排序', 'inplace 是否原地修改'],
        commonMistakes: ['未指定 ascending 默认升序', '多列排序时顺序错误', '排序后未重置索引']
      },
      {
        id: '4',
        title: '分箱分类',
        level: 0,
        description: '使用 pd.cut 将连续值划分为离散区间',
        example: 'pd.cut(ages, bins=[0, 18, 35, 60, 100], labels=["少年", "青年", "中年", "老年"])',
        keyPoints: ['bins 定义区间边界', 'labels 定义区间标签', 'right 控制区间开闭', 'include_lowest 包含最小值'],
        commonMistakes: ['bins 边界值归属错误', 'labels 数量与区间数不匹配', '未处理超出边界的值']
      },
      {
        id: '4.1',
        title: 'pd.cut 自定义分箱',
        level: 1,
        parentId: '4',
        description: '根据业务需求自定义分箱边界和标签',
        example: 'pd.cut(cum_pct, bins=[0, 0.8, 0.95, 1.0], labels=["A", "B", "C"], include_lowest=True)',
        keyPoints: ['边界值包含在右侧区间（默认）', 'include_lowest=True 包含最小值', 'labels 数量 = bins 数量 - 1'],
        commonMistakes: ['边界值恰好等于阈值时归属错误', '未设置 include_lowest 导致最小值变为 NaN', 'labels 为字符串列表时顺序错误']
      }
    ],
    story: '某连锁超市的商品经理发现，仓库里堆满了各种商品，但真正创造利润的只是一小部分。他听说过"80/20法则"，但从未用数据验证过。数据分析师小张接到任务：分析过去一年的销售数据，找出哪些商品贡献了大部分销售额，哪些商品只是占用了库存和资金。她需要计算每个商品的销售额，按降序排列后计算累计占比，然后将商品分为 A（核心）、B（重要）、C（一般）三类，为后续的库存管理和采购策略提供数据支撑。业务方特别要求：A 类商品必须保证不断货，C 类商品考虑清仓处理。',
    task: '计算单品销售额，降序排列后计算累计占比，使用 pd.cut 按累计占比阈值将商品分为 ABC 三类。',
    businessContext: '零售和电商行业的商品数量通常成千上万，但资源（仓库空间、采购资金、运营人力）是有限的。ABC 分析法帮助企业识别关键商品，将管理资源聚焦在少数高贡献商品上，实现精细化运营。A 类商品虽然数量占比少，但贡献了绝大部分销售额和利润，需要重点保障库存、优化陈列、密切监控销售动态；C 类商品数量多但贡献低，可考虑减少库存、捆绑促销甚至淘汰，从而释放资金和仓储空间。',
    stakeholders: ['商品经理', '采购部门', '仓储管理团队', '财务部门', '数据分析师'],
    keyChallenges: ['退货数据导致销售额为负', '同一商品多 SKU 需合并', '阈值设定需业务协商', '季节性商品销售额波动大', '新品无历史数据难以分类'],
    successCriteria: ['累计占比计算准确（总和为1）', 'ABC分类边界清晰', 'A类商品销售额占比约80%', '分类结果可解释且符合业务认知'],
    dataDictionary: [
      { column: 'product_id', meaning: '商品唯一编号', dirtyFeatures: '部分缺失', dataType: 'string', example: 'SKU_00123' },
      { column: 'product_name', meaning: '商品名称', dirtyFeatures: '大小写混用，含空格', dataType: 'string', example: ' 有机牛奶 1L ' },
      { column: 'category', meaning: '商品品类', dirtyFeatures: '分类层级不统一', dataType: 'string', example: '食品饮料/乳制品' },
      { column: 'amount', meaning: '销售金额（含退货为负）', dirtyFeatures: '退货记录为负数', dataType: 'float', example: '59.90' },
      { column: 'quantity', meaning: '销售数量（含退货为负）', dirtyFeatures: '部分为0', dataType: 'int', example: '2' },
      { column: 'order_date', meaning: '订单日期', dirtyFeatures: '多种日期格式', dataType: 'datetime', example: '2024-01-15' },
      { column: 'region', meaning: '销售区域', dirtyFeatures: '区域名称不统一', dataType: 'string', example: '华东/上海' }
    ]
  },
  project_10: {
    difficulty: '专家',
    estimatedTime: '90-120分钟',
    prerequisites: [
      '掌握前面所有项目的 Pandas 技能',
      '熟悉 sklearn 的 KMeans 聚类',
      '理解商品共现和协同过滤概念',
      '具备数据报告撰写能力'
    ],
    learningPath: ['共现矩阵', '用户聚类', '撰写报告'],
    estimatedTimePerStep: ['30-40分钟', '30-40分钟', '30-40分钟'],
    commonPitfalls: [
      '共现矩阵对角线未置零导致自关联干扰',
      'One-Hot 编码后未归一化直接聚类',
      '聚类数量 K 未通过业务验证',
      '报告只有数据没有业务洞察',
      '忽略数据分布偏态对聚类的影响'
    ],
    objectives: [
      {
        id: '1',
        text: '构建商品共现矩阵并找出强关联商品对',
        description: '学习使用 One-Hot 编码和矩阵乘法构建商品共现矩阵，找出经常一起购买的商品组合，为捆绑销售和关联推荐提供依据。',
        example: '将订单数据转为购物篮的 One-Hot 矩阵后，使用 df.T.dot(df) 计算商品共现次数，提取 Top10 强关联商品对。',
        keyConcepts: ['One-Hot编码', '共现矩阵', '矩阵乘法', '关联规则'],
        practicalTips: ['共现矩阵对角线应置零', '共现次数需结合支持度过滤', '考虑商品品类差异', 'TopN 结果需业务验证合理性']
      },
      {
        id: '2',
        text: '基于品类偏好进行 K-Means 聚类分析',
        description: '学习使用 crosstab 构建用户-品类偏好矩阵，进行标准化后使用 K-Means 聚类，将用户分为不同偏好群体。',
        example: '使用 pd.crosstab(user_id, category) 构建用户品类购买频次矩阵，Z-Score 标准化后聚为 4 类用户群体。',
        keyConcepts: ['用户画像', '品类偏好', 'K-Means聚类', '数据标准化'],
        practicalTips: ['先确定最优 K 值（肘部法则）', '标准化消除品类规模差异', '聚类后分析每类用户的品类特征', '可视化聚类结果辅助理解']
      },
      {
        id: '3',
        text: '撰写包含数据洞察和业务建议的分析报告',
        description: '学习将数据分析结果整理为结构化的业务报告，包含问题定义、分析方法、核心发现、业务建议等模块。',
        example: '报告结构：1) 背景与目标 2) 数据概况 3) 共现分析发现（Top10关联商品）4) 用户聚类结果（4类用户特征）5) 业务建议（捆绑策略、精准营销）。',
        keyConcepts: ['数据报告', '业务洞察', '可视化呈现', '决策建议'],
        practicalTips: ['结论先行，数据支撑', '使用图表增强可读性', '建议需具体可执行', '区分事实描述和推断建议']
      }
    ],
    knowledgePoints: [
      {
        id: '1',
        title: '商品共现分析',
        level: 0,
        description: '分析哪些商品经常出现在同一笔订单中，揭示商品间的关联关系',
        example: '购买尿布的顾客也经常购买啤酒，这是经典的商品共现案例。',
        keyPoints: ['共现 = 同时购买', '共现矩阵是对称矩阵', '需过滤低频商品噪声', '对角线无意义应置零'],
        commonMistakes: ['未过滤只出现一次的商品', '对角线未处理', '忽略共现的方向性', '未考虑商品品类差异']
      },
      {
        id: '1.1',
        title: '购物篮 One-Hot 编码',
        level: 1,
        parentId: '1',
        description: '将订单数据转换为商品是否出现的布尔矩阵',
        example: '订单1购买了{A,B}，订单2购买了{B,C} → One-Hot矩阵：行是订单，列是商品，值为0/1。',
        keyPoints: ['groupby + unstack 可实现', 'pivot_table 也可实现', '结果适合矩阵运算'],
        commonMistakes: ['同一订单同一商品多次购买未去重', '未处理退货订单', '商品数量过多导致矩阵稀疏']
      },
      {
        id: '1.2',
        title: '矩阵乘法计算共现',
        level: 1,
        parentId: '1',
        description: '使用矩阵乘法高效计算所有商品对的共现次数',
        example: 'df.T.dot(df) 计算商品列向量的内积，得到共现次数矩阵。',
        keyPoints: ['矩阵乘法是向量化运算', '结果对称只需看上三角', '结合阈值过滤弱关联'],
        commonMistakes: ['未将购买次数转为0/1', '矩阵过大导致内存不足', '未过滤对角线']
      },
      {
        id: '2',
        title: '用户聚类分析',
        level: 0,
        description: '将用户按购买行为特征分组，识别不同的用户群体',
        example: '将用户按品类偏好聚类，可能得到：母婴人群、数码爱好者、美妆达人等群体。',
        keyPoints: ['聚类前需特征工程', '标准化消除量纲影响', 'K值选择影响结果', '结果需业务解读'],
        commonMistakes: ['未标准化直接聚类', 'K值随意指定', '特征选择不当', '忽视聚类结果的稳定性']
      },
      {
        id: '2.1',
        title: '品类偏好特征工程',
        level: 1,
        parentId: '2',
        description: '将用户购买记录转换为用户-品类偏好矩阵作为聚类特征',
        example: 'pd.crosstab(df["user_id"], df["category"]) 得到每个用户在各品类的购买频次。',
        keyPoints: ['crosstab 快速构建矩阵', '可用金额替代频次', '可加入时间衰减权重', '稀疏品类需合并或删除'],
        commonMistakes: ['品类粒度过细导致稀疏', '未归一化导致大品类主导', '忽略用户购买频次差异']
      },
      {
        id: '2.2',
        title: 'K-Means 聚类实现',
        level: 1,
        parentId: '2',
        description: '使用 sklearn 的 KMeans 对用户进行无监督分群',
        example: 'KMeans(n_clusters=4, random_state=42, n_init=10).fit(X_scaled)',
        keyPoints: ['random_state 保证可复现', 'n_init 多次初始化选最优', 'fit_predict 同时训练和预测', 'inertia_ 评估聚类紧凑度'],
        commonMistakes: ['未标准化直接输入', 'n_init 过小陷入局部最优', 'K值未经验证', '忽略离群点影响']
      },
      {
        id: '2.3',
        title: '聚类结果业务解读',
        level: 1,
        parentId: '2',
        description: '分析每个聚类的特征，赋予业务含义和标签',
        example: 'Cluster 0：高频高客单价 → "高价值用户"；Cluster 1：低频母婴品类 → "母婴刚需用户"。',
        keyPoints: ['统计每类的特征均值', '与整体均值对比找差异', '命名需直观易懂', '验证与业务认知是否一致'],
        commonMistakes: ['只看统计不看业务', '命名过于技术化', '强行解释无意义的聚类', '未验证聚类的稳定性']
      },
      {
        id: '3',
        title: '数据分析报告撰写',
        level: 0,
        description: '将分析过程、发现和结论整理为结构化的业务报告',
        example: '报告包含：执行摘要、背景、方法、结果、建议、附录等章节。',
        keyPoints: ['受众决定内容深度', '图表比表格更易读', '建议需具体可执行', '区分事实和观点'],
        commonMistakes: ['堆砌数据没有洞察', '图表缺少标题和注释', '建议过于笼统', '忽视报告的逻辑结构']
      },
      {
        id: '3.1',
        title: '报告结构与要素',
        level: 1,
        parentId: '3',
        description: '标准数据分析报告应包含的核心模块',
        example: '1) 背景与目标 2) 数据说明 3) 分析方法 4) 核心发现（配图表）5) 业务建议 6) 后续行动。',
        keyPoints: ['结论先行', '一页一主题', '数字说话', '建议跟进'],
        commonMistakes: ['缺少背景说明', '方法描述过于技术', '发现和建议脱节', '没有下一步行动计划']
      }
    ],
    story: '某电商平台的数据负责人希望整合团队过去掌握的所有分析技能，完成一个端到端的实战项目。她需要回答三个关键业务问题：1）哪些商品经常一起被购买，可以用于捆绑销售？2）用户能否按购买偏好分成不同群体，实现精准营销？3）如何将分析结果转化为可执行的业务建议？分析师小陈拿到了过去三个月的订单数据，需要独立完成从数据清洗、特征工程、建模分析到报告撰写的全流程。这是对她 Pandas 技能和业务理解力的终极考验。',
    task: '构建商品共现矩阵找出 Top10 关联商品对，基于品类偏好进行 K-Means 聚类，最终撰写包含数据洞察和业务建议的完整分析报告。',
    businessContext: '在竞争激烈的电商环境中，精细化运营是提升 GMV 和用户留存的关键。商品共现分析直接支撑捆绑销售和关联推荐策略，能够提升客单价；用户聚类分析则是精准营销和个性化运营的基础，能够提高转化率和用户满意度。将两者结合并输出可落地的业务建议，是数据分析师从"取数工具人"升级为"业务决策伙伴"的核心能力体现。',
    stakeholders: ['数据负责人', '商品运营团队', '营销团队', '推荐算法团队', '高层管理层'],
    keyChallenges: ['数据量大导致内存和计算压力', '商品 SKU 过多导致共现矩阵稀疏', '用户行为噪声影响聚类质量', '业务建议需要跨部门协调', '报告需兼顾技术准确性和业务可读性'],
    successCriteria: ['共现矩阵构建正确，Top10关联合理', '用户聚类结果稳定且可解释', '每类用户有清晰的品类偏好特征', '报告包含具体可执行的业务建议', '分析过程代码规范、可复现'],
    dataDictionary: [
      { column: 'order_id', meaning: '订单唯一编号', dirtyFeatures: '无', dataType: 'string', example: 'ORD_20240115001' },
      { column: 'user_id', meaning: '用户唯一标识', dirtyFeatures: '部分匿名用户', dataType: 'string', example: 'U_987654' },
      { column: 'product_id', meaning: '商品 SKU 编号', dirtyFeatures: '无', dataType: 'string', example: 'SKU_54321' },
      { column: 'product_name', meaning: '商品名称', dirtyFeatures: '含规格信息', dataType: 'string', example: 'iPhone 15 Pro 256G 黑色' },
      { column: 'category', meaning: '商品一级品类', dirtyFeatures: '分类标准需统一', dataType: 'string', example: '手机数码' },
      { column: 'sub_category', meaning: '商品二级品类', dirtyFeatures: '部分缺失', dataType: 'string', example: '智能手机' },
      { column: 'quantity', meaning: '购买数量', dirtyFeatures: '部分为0（赠品）', dataType: 'int', example: '1' },
      { column: 'unit_price', meaning: '商品单价', dirtyFeatures: '部分为0', dataType: 'float', example: '8999.00' },
      { column: 'total_amount', meaning: '商品小计金额', dirtyFeatures: '应与 quantity * unit_price 一致', dataType: 'float', example: '8999.00' },
      { column: 'order_time', meaning: '订单创建时间', dirtyFeatures: '无', dataType: 'datetime', example: '2024-01-15 14:30:00' }
    ]
  }
}
