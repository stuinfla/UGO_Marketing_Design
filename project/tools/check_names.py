#!/usr/bin/env python3
"""Check (and optionally fix) how U-GO and other names are spelled in text.

Usage:
  python3 check_names.py <file-or-folder> [more...]          # report only
  python3 check_names.py --fix <file-or-folder> [more...]    # fix in place

Checks text files (.md .txt .html .htm .json .js .jsx .css .csv .svg .py).
It skips file names, URLs, e-mail addresses, code identifiers (e.g. ugo-beige,
UGO_Logo_horizontal.png, ugouniversity.org) so only words a reader sees change.
Exit code 1 if anything is wrong and --fix was not given.
"""
import re, sys, os

# (pattern, replacement, what it is)
RULES = [
    # Misspellings of the name. Not matched inside file names, URLs, e-mails or code (see the lookarounds).
    (r"(?<![\w./@-])(?:HUGO|Hugo|YUGO|Yugo|UGO|Ugo)(?![\w@-]|\.\w)", "U-GO", "U-GO misspelt (HUGO, YUGO, UGO, Ugo)"),
    (r"(?<![\w./@-])U\s+GO(?![\w@-]|\.\w)", "U-GO", "U-GO with a space"),
    (r"(?<![\w./@-])u-go(?![\w@-]|\.\w)", "U-GO", "U-GO in lower case"),
    (r"(?<![\w./@-])U-go(?![\w@-]|\.\w)", "U-GO", "U-GO with lower-case GO"),
    (r"\bNepal Future Fund\b", "Nepal Futures Fund", "Nepal Futures Fund (plural)"),
    (r"\bNepal Futures fund\b", "Nepal Futures Fund", "Nepal Futures Fund capitals"),
]
SKIP_SUFFIX = {".png", ".jpg", ".jpeg", ".webp", ".woff", ".woff2", ".pdf", ".zip", ".pptx", ".docx", ".xlsx"}
TEXT_SUFFIX = {".md", ".txt", ".html", ".htm", ".json", ".js", ".jsx", ".css", ".csv", ".svg", ".py"}

# Lines that list wrong forms on purpose (rules, "never" lists, the names table) are not checked.
EXEMPT = ("Never", "never", "misspelt", "UGO, Ugo", "name-check:ignore")

def exempt(line):
    return any(k in line for k in EXEMPT)

def scan_text(text):
    hits = []
    lines = text.split("\n")
    for pat, rep, label in RULES:
        for m in re.finditer(pat, text):
            n = text.count("\n", 0, m.start())
            if exempt(lines[n]):
                continue
            hits.append((n + 1, m.group(0), rep, label))
    return hits

def fix_text(text):
    lines = text.split("\n")
    count = 0
    for pat, rep, label in RULES:
        for i, line in enumerate(lines):
            if exempt(line):
                continue
            lines[i], n = re.subn(pat, rep, line)
            count += n
    return "\n".join(lines), count

def walk(paths):
    for p in paths:
        if os.path.isdir(p):
            for root, _, files in os.walk(p):
                for f in files:
                    if f == os.path.basename(__file__):
                        continue
                    yield os.path.join(root, f)
        else:
            yield p

def main(argv):
    fix = "--fix" in argv
    targets = [a for a in argv if a != "--fix"]
    if not targets:
        print(__doc__); return 2
    bad = 0
    for path in walk(targets):
        ext = os.path.splitext(path)[1].lower()
        if ext in SKIP_SUFFIX or ext not in TEXT_SUFFIX:
            continue
        try:
            text = open(path, encoding="utf-8").read()
        except (UnicodeDecodeError, OSError):
            continue
        hits = scan_text(text)
        if not hits:
            continue
        if fix:
            new, n = fix_text(text)
            if new != text:
                open(path, "w", encoding="utf-8").write(new)
                print(f"FIXED {n} in {path}")
        else:
            for line, found, rep, label in hits:
                print(f"{path}:{line}: '{found}' -> '{rep}' ({label})")
            bad += len(hits)
    if not fix:
        print("OK, no misspellings found" if bad == 0 else f"{bad} misspelling(s) found. Run with --fix to correct them.")
    return 1 if (bad and not fix) else 0

if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
