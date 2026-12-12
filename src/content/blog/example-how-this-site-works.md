---
title: "Example: how this site is built"
description: "A sample post showing what a blog post looks like. Delete it when you write your first real one."
date: 2026-12-12
topics: ["Notes", "Web"]
---

This is an **example post**. Every post is a Markdown file in `src/content/blog/`. The file name becomes the URL, so this one lives at `/blog/example-how-this-site-works/`.

## Writing a post

Create a new `.md` file, copy the block at the top (the "front matter"), and write below it. Topics create topic pages automatically, and they also show up as nodes in the graph on the home page.

```python
def hello(name: str) -> str:
    return f"Hello, {name}!"
```

> Set `draft: true` in the front matter to keep a post visible only on your computer while you work on it.

## Images

Put images in `public/images/` and reference them like `![alt text](/images/photo.jpg)`.
