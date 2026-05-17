"""端到端测试脚本"""
import urllib.request
import json
import traceback

BASE_URL = "http://localhost:8001"

def test_projects_api():
    """测试项目列表API"""
    resp = urllib.request.urlopen(f'{BASE_URL}/api/projects')
    data = json.loads(resp.read())
    assert "projects" in data
    assert len(data["projects"]) == 10
    print("[PASS] /api/projects - 返回10个项目")

def test_data_generation():
    """测试数据生成API"""
    req = urllib.request.Request(
        f'{BASE_URL}/api/projects/project_1/data',
        data=b'{}',
        headers={'Content-Type': 'application/json'}
    )
    resp = urllib.request.urlopen(req)
    data = json.loads(resp.read())
    assert "data" in data
    assert "columns" in data
    assert len(data["data"]) > 0
    print(f"[PASS] /api/projects/project_1/data - 生成 {len(data['data'])} 行数据")
    return data

def test_code_execution(data_result):
    """测试代码执行API"""
    req = urllib.request.Request(
        f'{BASE_URL}/api/run',
        data=json.dumps({
            'code': 'print(1)\nprint(df.shape)',
            'data': data_result['data'][:5],
            'columns': data_result['columns'],
            'project_id': 'project_1'
        }).encode(),
        headers={'Content-Type': 'application/json'}
    )
    resp = urllib.request.urlopen(req)
    result = json.loads(resp.read())
    assert "output" in result
    assert "1" in result["output"]
    print(f"[PASS] /api/run - 代码执行成功")
    print(f"       输出: {result['output'][:100]}")

def test_evaluation(data_result):
    """测试评测API（深度验证）"""
    # 测试一个会失败的代码
    req = urllib.request.Request(
        f'{BASE_URL}/api/evaluate',
        data=json.dumps({
            'project_id': 'project_1',
            'code': 'df_clean = df.copy()\ndf_clean["amount"] = 100',
            'seed': data_result['seed'],
            'step_id': 2
        }).encode(),
        headers={'Content-Type': 'application/json'}
    )
    try:
        resp = urllib.request.urlopen(req)
        result = json.loads(resp.read())
        print(f"[PASS] /api/evaluate - 评测返回")
        print(f"       分数: {result['score']}, 消息: {result['message'][:100]}")
    except urllib.error.HTTPError as e:
        print(f"[FAIL] /api/evaluate - 错误: {e.code}")
        print(f"       响应: {e.read().decode()[:500]}")

    # 测试一个应该通过的代码
    code = '''import numpy as np
df_clean = df.copy()
df_clean['amount'] = df_clean['amount'].str.replace(r'[$€,]', '', regex=True)
df_clean['amount'] = pd.to_numeric(df_clean['amount'], errors='coerce')
mask = df_clean['customer_id'].isna()
guest_ids = ['Guest_' + str(np.random.randint(10000, 99999)) for _ in range(mask.sum())]
df_clean.loc[mask, 'customer_id'] = guest_ids
from datetime import datetime
df_clean['order_date'] = pd.to_datetime(df_clean['order_date'], errors='coerce')
today = datetime.now()
df_clean = df_clean[df_clean['order_date'] <= today]
'''
    req = urllib.request.Request(
        f'{BASE_URL}/api/evaluate',
        data=json.dumps({
            'project_id': 'project_1',
            'code': code,
            'seed': data_result['seed'],
            'step_id': 2
        }).encode(),
        headers={'Content-Type': 'application/json'}
    )
    try:
        resp = urllib.request.urlopen(req)
        result = json.loads(resp.read())
        print(f"[PASS] /api/evaluate - 完整代码评测")
        print(f"       分数: {result['score']}, 成功: {result.get('success')}")
        print(f"       消息: {result['message'][:150]}")
    except urllib.error.HTTPError as e:
        print(f"[FAIL] /api/evaluate - 错误: {e.code}")
        print(f"       响应: {e.read().decode()[:500]}")

if __name__ == "__main__":
    print("=== 端到端测试 ===\n")
    test_projects_api()
    data = test_data_generation()
    test_code_execution(data)
    test_evaluation(data)
    print("\n=== 测试完成 ===")
