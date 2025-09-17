#!/usr/bin/env python3
import nbformat, os, sys
from nbconvert import MarkdownExporter
from pathlib import Path
import datetime

SRC_DIR = Path("notebooks")   # where your ipynb files live
OUT_DIR = Path("src/posts")   # destination for markdown posts
OUT_DIR.mkdir(parents=True, exist_ok=True)

exporter = MarkdownExporter()
exporter.exclude_output = True

for ipynb in SRC_DIR.glob("*.ipynb"):
    nb = nbformat.read(str(ipynb), as_version=4)
    (body, resources) = exporter.from_notebook_node(nb)
    title = nb.metadata.get("title", ipynb.stem)
    date = nb.metadata.get("date", datetime.date.today().isoformat())
    excerpt = nb.metadata.get("excerpt", "")
    frontmatter = f"---\ntitle: \"{title}\"\ndate: \"{date}\"\nexcerpt: \"{excerpt}\"\n---\n\n"
    out_file = OUT_DIR / f"{ipynb.stem}.md"
    with open(out_file, "w", encoding="utf8") as f:
        f.write(frontmatter)
        f.write(body)
    print("wrote", out_file)
