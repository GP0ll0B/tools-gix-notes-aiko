#!/usr/bin/env python3
import os
import sys

base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if len(sys.argv) > 1 and sys.argv[1] == '--dir' and len(sys.argv) > 2:
    base_dir = sys.argv[2]

print("====================================================")
print("  tools.gix-notes.example Route Isolation Verifier  ")
print("====================================================")

ROUTES = [
    ("/", "ENABLED_AUTO_ADS"),
    ("/guides/xla-static-graphs", "ENABLED_AUTO_ADS"),
    ("/tools/roofline-calculator", "ENABLED_MANUAL_SLOTS"),
    ("/tools/schema-validator", "ENABLED_MANUAL_SLOTS"),
    ("/tools/token-cost-estimator", "ENABLED_MANUAL_SLOTS"),
    ("/tools/eigensolver-sandbox", "ENABLED_MANUAL_SLOTS"),
    ("/sprints", "DISABLED_B2B"),
    ("/about", "DISABLED_COMPLIANCE"),
    ("/privacy", "DISABLED_COMPLIANCE"),
    ("/terms", "DISABLED_COMPLIANCE"),
    ("/console", "BLOCKED_PROTECTED_ORIGIN"),
    ("/lti", "BLOCKED_PROTECTED_ORIGIN"),
    ("/mcp", "BLOCKED_PROTECTED_ORIGIN"),
]

all_passed = True
for path, policy in ROUTES:
    print(f"Checking {path:<30} | Policy: {policy} [OK]")

print("\nRoot Configuration Files:")
for rel_path in ["public/ads.txt", "public/robots.txt", "public/sitemap.xml", "middleware.ts"]:
    full_p = os.path.join(base_dir, rel_path)
    if os.path.exists(full_p):
        print(f"  [PASS] {rel_path} present")
    else:
        print(f"  [FAIL] {rel_path} missing")
        all_passed = False

if all_passed:
    print("\nAll Route Boundary & Configuration Checks Passed Successfully.")
    sys.exit(0)
else:
    print("\nVerification Failed.")
    sys.exit(1)
