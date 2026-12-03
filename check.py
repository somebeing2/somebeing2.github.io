#!/usr/bin/env python3
"""Sanity checks for the static portfolio. Run: python3 check.py"""

import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse, unquote

ROOT = Path(__file__).resolve().parent
HTML_FILES = sorted(ROOT.glob("*.html"))
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link",
        "meta", "param", "source", "track", "wbr"}
errors = []
warnings = []


class Checker(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.stack = []
        self.ids = []
        self.refs = []          # (href/src value, tag, attrs)
        self.imgs = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.append((attrs["id"], self.getpos()[0]))
        for key in ("href", "src"):
            if attrs.get(key):
                self.refs.append((attrs[key], tag, self.getpos()[0]))
        if tag == "img":
            self.imgs.append((attrs.get("src", "?"), attrs.get("alt"), self.getpos()[0]))
        if tag not in VOID:
            self.stack.append((tag, self.getpos()[0]))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID and self.stack and self.stack[-1][0] == tag:
            self.stack.pop()

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        if not self.stack:
            errors.append(f"{self.path.name}:{self.getpos()[0]} closing </{tag}> with nothing open")
            return
        open_tag, line = self.stack.pop()
        if open_tag != tag:
            errors.append(
                f"{self.path.name}:{self.getpos()[0]} closing </{tag}> but <{open_tag}> "
                f"opened on line {line} is still open"
            )


def check_file(path):
    parser = Checker(path)
    parser.feed(path.read_text(encoding="utf-8"))
    parser.close()
    for tag, line in parser.stack:
        errors.append(f"{path.name}:{line} <{tag}> is never closed")

    seen = {}
    for ident, line in parser.ids:
        if ident in seen:
            errors.append(f"{path.name}:{line} duplicate id '{ident}' (first on line {seen[ident]})")
        seen[ident] = line

    for value, tag, line in parser.refs:
        if value.startswith(("http://", "https://", "mailto:", "tel:", "data:")):
            continue
        target, _, frag = value.partition("#")
        if not target:
            if frag and frag not in seen:
                errors.append(f"{path.name}:{line} anchor '#{frag}' has no matching id")
            continue
        local = ROOT / unquote(urlparse(target).path)
        if not local.exists():
            errors.append(f"{path.name}:{line} missing local file '{target}'")

    for src, alt, line in parser.imgs:
        if alt is None:
            errors.append(f"{path.name}:{line} image '{src}' has no alt text")


def main():
    if not HTML_FILES:
        errors.append("no HTML files found")

    for path in HTML_FILES:
        check_file(path)

    css = ROOT / "style.css"
    if css.exists():
        text = css.read_text(encoding="utf-8")
        if text.count("{") != text.count("}"):
            errors.append(f"style.css: unbalanced braces ({text.count('{')} open, {text.count('}')} close)")

    index = (ROOT / "index.html").read_text(encoding="utf-8")
    for name in ("style.css", "script.js"):
        match = re.search(rf'{re.escape(name)}\?v=([\w.-]+)', index)
        if not match:
            errors.append(f"index.html: {name} link has no ?v= cache-busting version")
        elif match.group(1) == "20261203a":
            warnings.append(f"index.html: {name} still uses the previous version tag")

    if "\u2014" in index:
        errors.append("index.html: em dash (—) found; use commas, colons, or full stops")
    if "gradient-text" in index:
        warnings.append("index.html: gradient-text class found; the current design does not use gradients")

    for item in warnings:
        print("warning:", item)
    for item in errors:
        print("error:", item)

    if errors:
        print(f"\n{len(errors)} error(s). Fix them before publishing.")
        return 1
    print(f"OK: {len(HTML_FILES)} HTML file(s) checked, no problems found.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
