"""Fix all 'or' patterns in step_evaluator.py"""
import re

with open('step_evaluator.py', 'r', encoding='utf-8') as f:
    content = f.read()

# Pattern: local_vars.get("X") or local_vars.get("Y")
# Replace with: local_vars.get("X") if "X" in local_vars else local_vars.get("Y")

def replace_or_pattern(match):
    full = match.group(0)
    # Extract the two get calls
    gets = re.findall(r'local_vars\.get\("([^"]+)"\)', full)
    if len(gets) == 2:
        return f'local_vars.get("{gets[0]}") if "{gets[0]}" in local_vars else local_vars.get("{gets[1]}")'
    return full

# Find all patterns
pattern = r'local_vars\.get\("[^"]+"\) or local_vars\.get\("[^"]+"\)'
matches = re.findall(pattern, content)
print(f"Found {len(matches)} patterns to fix:")
for m in matches:
    print(f"  {m}")

# Replace all
new_content = re.sub(pattern, replace_or_pattern, content)

with open('step_evaluator.py', 'w', encoding='utf-8') as f:
    f.write(new_content)

print(f"\nFixed {len(matches)} patterns.")
