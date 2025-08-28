# Read the HTML file to understand its complete structure
with open('enhanced_employee_management_system_with_telemarketing_dashboard.html', 'r', encoding='utf-8') as f:
    content = f.read()

print(f"File size: {len(content)} characters")
print("=" * 50)
print("First 2000 characters:")
print(content[:2000])
print("\n" + "=" * 50)
print("HTML structure analysis:")

# Extract key structure elements
import re

# Find main containers and key IDs
containers = re.findall(r'<div[^>]*class="([^"]*)"[^>]*>', content)
ids = re.findall(r'id="([^"]*)"', content)

print(f"Found {len(set(containers))} unique container classes")
print(f"Found {len(set(ids))} unique IDs")

print("\nKey container classes:")
unique_containers = list(set(containers))[:20]  # Show first 20
for container in sorted(unique_containers):
    if container:
        print(f"  - {container}")

print("\nKey IDs:")
unique_ids = list(set(ids))[:20]  # Show first 20
for id_name in sorted(unique_ids):
    if id_name:
        print(f"  - {id_name}")