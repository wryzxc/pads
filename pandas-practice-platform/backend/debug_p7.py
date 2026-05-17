from data_generator.generator import DataGenerator
import pandas as pd

gen = DataGenerator()
data = gen.generate("project_7", seed=42)
df = pd.DataFrame(data["data"])
print("Columns:", df.columns.tolist())
print("\nFirst 5 rows:")
print(df.head())
print("\nType distribution:")
print(df['type'].value_counts())
print("\nClick columns (first 3):")
print(df[df['type'] == 'click'].head(3))
print("\nOrder columns (first 3):")
print(df[df['type'] == 'order'].head(3))
