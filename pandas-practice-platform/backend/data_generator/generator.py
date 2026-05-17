import pandas as pd
import numpy as np
from faker import Faker
import random
from datetime import datetime, timedelta

class DataGenerator:
    def __init__(self):
        self.fake = Faker()
    
    def generate(self, project_id: str, seed: int = None):
        if seed is None:
            seed = random.randint(1, 10000)
        
        random.seed(seed)
        np.random.seed(seed)
        self.fake.seed_instance(seed)
        
        generators = {
            "project_1": self._generate_project_1,
            "project_2": self._generate_project_2,
            "project_3": self._generate_project_3,
            "project_4": self._generate_project_4,
            "project_5": self._generate_project_5,
            "project_6": self._generate_project_6,
            "project_7": self._generate_project_7,
            "project_8": self._generate_project_8,
            "project_9": self._generate_project_9,
            "project_10": self._generate_project_10,
        }
        
        if project_id not in generators:
            raise ValueError(f"Unknown project: {project_id}")
        
        df = generators[project_id]()
        
        # 将 NaN 替换为 None，确保 JSON 序列化成功
        df = df.replace({np.nan: None})
        
        return {
            "data": df.to_dict(orient="records"),
            "columns": df.columns.tolist(),
            "seed": seed,
            "preview": df.head(10).to_dict(orient="records")
        }
    
    def _generate_project_1(self):
        n = 200
        data = {
            "order_id": [f"ORD-{i:05d}" for i in range(1, n+1)],
            "customer_id": [self.fake.uuid4() if random.random() > 0.15 else None for _ in range(n)],
            "amount": [
                random.choice([
                    f"${random.randint(100, 5000):,}.00",
                    f"€{random.randint(50, 4000):.1f}",
                    f"{random.randint(1000, 10000)} JPY",
                    None
                ]) for _ in range(n)
            ],
            "order_date": [
                random.choice([
                    self.fake.date_between(start_date="-2y", end_date="today").strftime("%m/%d/%Y"),
                    self.fake.date_between(start_date="-2y", end_date="today").strftime("%Y-%m-%d"),
                    self.fake.date_between(start_date="-2y", end_date="+30d").strftime("%d-%m-%Y"),
                    None
                ]) for _ in range(n)
            ],
            "warehouse": [random.choice(["US-East", "EU-West", "Asia-Pacific", None]) for _ in range(n)]
        }
        return pd.DataFrame(data)
    
    def _generate_project_2(self):
        n = 500
        users = [f"USER_{i:03d}" for i in range(1, 51)]
        actions = ["click", "add_to_cart", "favorite", "purchase", "view"]
        
        data = []
        base_time = datetime.now() - timedelta(days=30)
        
        for _ in range(n):
            user = random.choice(users)
            action = random.choice(actions)
            timestamp = base_time + timedelta(
                days=random.randint(0, 30),
                hours=random.randint(0, 23),
                minutes=random.randint(0, 59)
            )
            data.append({
                "user_id": user,
                "action_type": action,
                "timestamp": timestamp.strftime("%Y-%m-%d %H:%M:%S"),
                "page": random.choice(["/home", "/product", "/cart", "/checkout"]),
                "duration_sec": random.randint(1, 300) if action == "view" else None
            })
        
        return pd.DataFrame(data).sort_values("timestamp").reset_index(drop=True)
    
    def _generate_project_3(self):
        products = ["尿布", "啤酒", "牛奶", "面包", "鸡蛋", "可乐", "薯片", "巧克力", "洗发水", "牙膏"]
        n_transactions = 300
        
        data = []
        for i in range(1, n_transactions + 1):
            n_items = random.randint(1, 6)
            basket = random.sample(products, n_items)
            for product in basket:
                data.append({
                    "order_id": f"T{i:04d}",
                    "product_name": product,
                    "quantity": random.randint(1, 3)
                })
        
        return pd.DataFrame(data)
    
    def _generate_project_4(self):
        n_customers = 100
        n_orders = 500
        
        customers = [f"CUST_{i:03d}" for i in range(1, n_customers + 1)]
        
        data = []
        for _ in range(n_orders):
            customer = random.choice(customers)
            order_date = self.fake.date_between(start_date="-1y", end_date="today")
            amount = round(random.uniform(10, 1000), 2)
            data.append({
                "customer_id": customer,
                "order_id": f"ORD_{random.randint(1000, 9999)}",
                "order_date": order_date.strftime("%Y-%m-%d"),
                "amount": amount
            })
        
        return pd.DataFrame(data)
    
    def _generate_project_5(self):
        return self._generate_project_4()
    
    def _generate_project_6(self):
        n_hours = 720
        base_time = datetime.now() - timedelta(hours=n_hours)
        
        data = []
        for i in range(n_hours):
            timestamp = base_time + timedelta(hours=i)
            base_gmv = 5000 + 2000 * np.sin(2 * np.pi * i / 24)
            noise = np.random.normal(0, 500)
            
            if i == 500:
                gmv = base_gmv * 0.3
            elif i == 650:
                gmv = base_gmv * 2.5
            else:
                gmv = base_gmv + noise
            
            data.append({
                "timestamp": timestamp.strftime("%Y-%m-%d %H:%M:%S"),
                "gmv": round(max(0, gmv), 2),
                "category": random.choice([" electronics", "clothing", "food", "home"])
            })
        
        return pd.DataFrame(data)
    
    def _generate_project_7(self):
        n_clicks = 200
        n_orders = 80
        
        channels = ["google_ads", "facebook", "tiktok", "organic", "email"]
        
        clicks = []
        base_time = datetime.now() - timedelta(days=30)
        for i in range(n_clicks):
            clicks.append({
                "click_id": f"CLK_{i:04d}",
                "user_id": f"USER_{random.randint(1, 100):03d}",
                "channel": random.choice(channels),
                "click_time": (base_time + timedelta(
                    days=random.randint(0, 30),
                    hours=random.randint(0, 23),
                    minutes=random.randint(0, 59)
                )).strftime("%Y-%m-%d %H:%M:%S"),
                "cost": round(random.uniform(0.5, 5.0), 2)
            })
        
        orders = []
        for i in range(n_orders):
            orders.append({
                "order_id": f"ORD_{i:04d}",
                "user_id": f"USER_{random.randint(1, 100):03d}",
                "order_time": (base_time + timedelta(
                    days=random.randint(0, 30),
                    hours=random.randint(0, 23),
                    minutes=random.randint(0, 59)
                )).strftime("%Y-%m-%d %H:%M:%S"),
                "revenue": round(random.uniform(20, 500), 2),
                "type": "order"
            })
        
        # 合并点击和订单数据，添加类型标识
        clicks_df = pd.DataFrame(clicks)
        clicks_df["type"] = "click"
        clicks_df = clicks_df.rename(columns={"click_time": "timestamp", "cost": "value"})
        
        orders_df = pd.DataFrame(orders)
        orders_df = orders_df.rename(columns={"order_time": "timestamp", "revenue": "value"})
        
        combined = pd.concat([clicks_df, orders_df], ignore_index=True)
        return combined.sort_values("timestamp").reset_index(drop=True)
    
    def _generate_project_8(self):
        n = 100
        
        reviews = [
            "<p>Great product! 😊</p>",
            "Terrible service... 👎",
            "It's okay, nothing special.",
            "<div>LOVE IT!!! ❤️❤️❤️</div>",
            "Not worth the price 😤",
            "Amazing quality, highly recommend! 👍",
            "<span>Could be better...</span>",
            "Perfect! Just what I needed.",
            "😡😡😡 Worst experience ever!!!",
            "Good value for money. 😊👍"
        ]
        
        data = []
        for i in range(n):
            data.append({
                "review_id": f"REV_{i:04d}",
                "product_id": f"PROD_{random.randint(1, 20):03d}",
                "user_id": f"USER_{random.randint(1, 50):03d}",
                "rating": random.randint(1, 5),
                "review_text": random.choice(reviews),
                "date": self.fake.date_between(start_date="-6m", end_date="today").strftime("%Y-%m-%d")
            })
        
        return pd.DataFrame(data)
    
    def _generate_project_9(self):
        n_products = 50
        
        products = [f"Product_{i:02d}" for i in range(1, n_products + 1)]
        
        data = []
        for product in products:
            sales = random.randint(10, 1000)
            price = round(random.uniform(10, 200), 2)
            data.append({
                "product": product,
                "sales_qty": sales,
                "price": price,
                "amount": round(sales * price, 2)
            })
        
        return pd.DataFrame(data)
    
    def _generate_project_10(self):
        return self._generate_project_3()