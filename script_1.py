# Let's look at the navigation and main layout structure
import re

# Find the main navigation/sidebar structure
nav_section = re.search(r'<!-- Navigation.*?</nav>', content, re.DOTALL)
if nav_section:
    print("Navigation section found:")
    print(nav_section.group()[:1000] + "..." if len(nav_section.group()) > 1000 else nav_section.group())

print("\n" + "=" * 50)

# Find the main dashboard containers
dashboard_sections = re.findall(r'<div[^>]*id="([^"]*dashboard[^"]*)"[^>]*>', content, re.IGNORECASE)
print(f"Dashboard sections found: {dashboard_sections}")

print("\n" + "=" * 50)

# Look for existing CSS classes that we need to preserve
existing_css = re.search(r'<style>(.*?)</style>', content, re.DOTALL)
if existing_css:
    css_content = existing_css.group(1)
    print("Existing CSS variables:")
    css_vars = re.findall(r'--[^:]+:', css_content)
    for var in css_vars[:10]:  # Show first 10
        print(f"  {var}")

print("\n" + "=" * 50)

# Look for JavaScript function names to understand functionality
js_functions = re.findall(r'function\s+(\w+)', content)
print(f"JavaScript functions found: {list(set(js_functions))[:15]}")  # Show first 15