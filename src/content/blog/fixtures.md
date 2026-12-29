---
title: A folder of tiny broken websites
pubDate: 2026-10-27
description: My favorite test cases for a Markdown link checker.
tags: [Go, Testing]
draft: false
---

When a link checker reports a missing page, I want the file, the line and the exact link that failed. I also want a quick way to reproduce the failure six months later.

## One directory per surprise

I keep a folder of miniature sites next to the tests. Each has an index page, a destination and a plain text file containing the expected report.

```text
fixtures/
  heading-with-accent/
    index.md
    guide.md
    expected.txt
  missing-fragment/
    index.md
    guide.md
    expected.txt
```

## Keep the output stable

Directory traversal order used to make my tests flaky. Sorting diagnostics by filename and line number before printing solved that problem. It also made the tool nicer to run locally.

For the next bug, I’ll start by adding another two-page website.
