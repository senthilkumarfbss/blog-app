# Dev Notes: a sample blog for a software engineer

A small blog built with plain HTML, CSS and JavaScript. It has no frameworks and no build step.

## Features
- A list of posts with **search** and **tag filters**
- A page for each post, with code blocks and reading time
- An About page
- **Dark mode** that follows your system setting and remembers your choice
- A responsive layout that works on mobile

## Run it
Open `index.html` in your browser. Or start a small local server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Project structure
```
blog-app/
├── index.html      # Page shell: header, main area, footer
├── css/styles.css  # All styling, with theme colors as CSS variables
├── js/posts.js     # Blog post data. Add new posts here.
└── js/app.js       # Routing, rendering, search, tags, dark mode
```

## Add a new post
Open `js/posts.js`, copy one of the post objects, and change `slug`, `title`, `date`, `tags`, `summary` and `body`. Then refresh the page.
