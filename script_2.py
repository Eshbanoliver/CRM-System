# Let's examine key structural elements more closely
print("=== MAIN LAYOUT STRUCTURE ===")

# Find the main container structure
main_containers = re.findall(r'<div[^>]*class="[^"]*container[^"]*"[^>]*>', content)
print(f"Container elements: {len(main_containers)}")
if main_containers:
    for i, container in enumerate(main_containers[:3]):
        print(f"  {i+1}: {container}")

print("\n=== CARD COMPONENTS ===")
# Find card structures
cards = re.findall(r'<div[^>]*class="[^"]*card[^"]*"[^>]*>', content)
print(f"Card elements: {len(cards)}")
if cards:
    for i, card in enumerate(cards[:5]):
        print(f"  {i+1}: {card}")

print("\n=== TABLE COMPONENTS ===")
# Find table structures
tables = re.findall(r'<table[^>]*class="([^"]*)"[^>]*>', content)
print(f"Table classes: {list(set(tables))}")

print("\n=== BUTTON COMPONENTS ===")
# Find button classes
buttons = re.findall(r'<button[^>]*class="([^"]*)"[^>]*>', content)
unique_button_classes = list(set(buttons))
print(f"Button classes: {unique_button_classes[:10]}")

print("\n=== MODAL COMPONENTS ===")
# Find modals
modals = re.findall(r'<div[^>]*class="[^"]*modal[^"]*"[^>]*>', content)
print(f"Modal elements: {len(modals)}")

print("\n=== FORM COMPONENTS ===")
# Find form classes
forms = re.findall(r'<form[^>]*class="([^"]*)"[^>]*>', content)
print(f"Form classes: {list(set(forms))}")

print("\n=== SIDEBAR/NAV STRUCTURE ===")
# Look for navigation structure
sidebar_nav = re.search(r'<nav[^>]*>(.*?)</nav>', content, re.DOTALL)
if sidebar_nav:
    nav_content = sidebar_nav.group(1)[:500]
    print(f"Nav content preview: {nav_content}...")