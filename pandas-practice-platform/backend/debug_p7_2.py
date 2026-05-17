from data_generator.generator import DataGenerator
import pandas as pd

gen = DataGenerator()
data = gen.generate("project_7", seed=42)
df = pd.DataFrame(data["data"])

df_clicks = df[df['type'] == 'click'].copy()
df_orders = df[df['type'] == 'order'].copy()

df_clicks['timestamp'] = pd.to_datetime(df_clicks['timestamp'])
df_orders['timestamp'] = pd.to_datetime(df_orders['timestamp'])

print("df_orders columns:", df_orders.columns.tolist())
print("df_orders order_id sample:", df_orders['order_id'].dropna().head().tolist())

merged = pd.merge_asof(
    df_orders.sort_values('timestamp'),
    df_clicks.sort_values('timestamp'),
    left_on='timestamp',
    right_on='timestamp',
    by='user_id',
    direction='backward',
    tolerance=pd.Timedelta('1H')
)

print("\nmerged columns:", merged.columns.tolist())
print("\nmerged order_id sample:", merged['order_id'].head().tolist())
print("\nmerged head:")
print(merged.head())
