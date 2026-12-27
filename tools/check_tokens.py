#!/usr/bin/env python3
"""Check that solution/styles.css :root variables exactly match inputs/tokens.json.

Usage:  python tools/check_tokens.py [--json]
Exit code 0 when every token matches (diff == 0).
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOKENS = os.path.join(ROOT, "inputs", "tokens.json")
CSS = os.path.join(ROOT, "solution", "styles.css")


def flatten(tokens, prefix=""):
    out = {}
    for k, v in tokens.items():
        if isinstance(v, dict):
            out.update(flatten(v, prefix + k + "-"))
        else:
            out[prefix + k] = v
    return out


def main():
    tokens = flatten(json.load(open(TOKENS, encoding="utf-8")))
    css = open(CSS, encoding="utf-8").read()
    m = re.search(r":root\s*\{(.*?)\}", css, re.S)
    if not m:
        print(json.dumps({"passed": False, "error": ":root block not found"}))
        return 1
    declared = dict(re.findall(r"--([a-z0-9-]+)\s*:\s*([^;]+);", m.group(1)))
    declared = {k: v.strip() for k, v in declared.items()}
    mismatches = []
    missing = []
    for name, value in tokens.items():
        if name not in declared:
            missing.append(name)
        elif declared[name] != value:
            mismatches.append({"token": name, "expected": value, "actual": declared[name]})
    extra = [k for k in declared if k not in tokens]
    report = {
        "tokens_checked": len(tokens),
        "css_variables_found": len(declared),
        "missing": missing,
        "mismatches": mismatches,
        "extra_css_variables": extra,
        "diff": len(missing) + len(mismatches),
        "passed": len(missing) == 0 and len(mismatches) == 0,
    }
    print(json.dumps(report, ensure_ascii=False, indent=2))
    return 0 if report["passed"] else 1


if __name__ == "__main__":
    sys.exit(main())
