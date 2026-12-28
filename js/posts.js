// ============================================================
// Blog post data.
// To add a new post, copy one of the objects below and edit it.
// - slug:  used in the URL (#/post/<slug>), must be unique
// - date:  YYYY-MM-DD
// - body:  HTML string (use backticks so it can span lines)
// ============================================================

const POSTS = [
  {
    slug: "rest-api-best-practices",
    title: "REST API Best Practices I Wish I'd Known Sooner",
    date: "2026-12-20",
    tags: ["api", "backend"],
    summary: "Practical rules for designing REST APIs that are predictable, consistent, and easy to use.",
    body: `
      <p>A good API feels obvious: developers can guess how it works before they read the docs. These are the conventions that get you there.</p>

      <h2>1. Use nouns for resources, HTTP methods for actions</h2>
      <p>The URL names the <em>thing</em>; the method says what you're doing to it.</p>
      <pre><code>GET    /users          # list users
POST   /users          # create a user
GET    /users/42       # get one user
PATCH  /users/42       # update part of a user
DELETE /users/42       # delete a user</code></pre>
      <p>Avoid verbs in paths like <code>/getUsers</code> or <code>/createUser</code>.</p>

      <h2>2. Return the right status codes</h2>
      <ul>
        <li><code>200 OK</code>: success with a response body</li>
        <li><code>201 Created</code>: a new resource was created</li>
        <li><code>204 No Content</code>: success, nothing to return (e.g. after DELETE)</li>
        <li><code>400 Bad Request</code>: the client sent invalid data</li>
        <li><code>401 Unauthorized</code> / <code>403 Forbidden</code>: not logged in / not allowed</li>
        <li><code>404 Not Found</code>: the resource doesn't exist</li>
        <li><code>500 Internal Server Error</code>: something broke on the server</li>
      </ul>

      <h2>3. Make errors consistent and helpful</h2>
      <p>Every error should have the same shape, so clients can handle them in one place:</p>
      <pre><code>{
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "Email is not valid",
    "field": "email"
  }
}</code></pre>

      <h2>4. Paginate list endpoints</h2>
      <p>Never return an unbounded list. Use a limit and a cursor (or page number):</p>
      <pre><code>GET /posts?limit=20&amp;cursor=eyJpZCI6MTAwfQ</code></pre>
      <p>Include the next cursor in the response so clients know how to fetch more.</p>

      <h2>5. Version your API</h2>
      <p>Breaking changes are inevitable. Put a version in the path from day one:</p>
      <pre><code>/v1/users</code></pre>

      <h2>6. Support filtering and sorting with query params</h2>
      <pre><code>GET /orders?status=shipped&amp;sort=-created_at</code></pre>

      <h2>7. Make writes safe to retry</h2>
      <p>Networks fail. <code>PUT</code> and <code>DELETE</code> should be idempotent, and for <code>POST</code> consider an <code>Idempotency-Key</code> header so a retried payment doesn't charge twice.</p>

      <blockquote>Consistency beats cleverness. Pick conventions and apply them everywhere.</blockquote>
    `,
  },
  {
    slug: "git-habits-that-save-time",
    title: "5 Git Habits That Save Me Hours Every Week",
    date: "2026-12-10",
    tags: ["git", "productivity"],
    summary: "Small changes to how you use Git that pay off every single day.",
    body: `
      <p>Git is the tool most of us touch dozens of times a day, yet many engineers only use a handful of commands. Here are five habits that made a real difference for me.</p>

      <h2>1. Commit small, commit often</h2>
      <p>Small commits are easier to review, revert, and understand later. If your commit message needs the word "and", it's probably two commits.</p>

      <h2>2. Use <code>git add -p</code></h2>
      <p>Interactive staging lets you pick exactly which changes go into a commit:</p>
      <pre><code>git add -p src/app.js</code></pre>

      <h2>3. Write messages for your future self</h2>
      <blockquote>A good commit message explains <em>why</em>, not just <em>what</em>.</blockquote>

      <h2>4. Rebase your feature branch before opening a PR</h2>
      <pre><code>git fetch origin
git rebase origin/main</code></pre>

      <h2>5. Learn <code>git reflog</code></h2>
      <p>It's your safety net. Almost nothing in Git is truly lost — reflog shows you where <code>HEAD</code> has been, so you can recover "deleted" work.</p>
    `,
  },
  {
    slug: "system-design-url-shortener",
    title: "System Design Basics: Building a URL Shortener",
    date: "2026-11-28",
    tags: ["system-design", "backend"],
    summary: "Walking through a classic interview question: requirements, data model, and scaling.",
    body: `
      <p>The URL shortener is a classic system design question because it's simple to describe but touches many core concepts.</p>

      <h2>Requirements</h2>
      <ul>
        <li>Given a long URL, return a short one (e.g. <code>sho.rt/abc123</code>)</li>
        <li>Visiting the short URL redirects to the original</li>
        <li>Very read-heavy: roughly 100 reads for every write</li>
      </ul>

      <h2>Generating the short code</h2>
      <p>A common approach is to take an auto-incrementing ID and encode it in base62:</p>
      <pre><code>const ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

function toBase62(num) {
  let out = "";
  while (num > 0) {
    out = ALPHABET[num % 62] + out;
    num = Math.floor(num / 62);
  }
  return out || "0";
}</code></pre>

      <h2>Scaling reads</h2>
      <p>Since reads dominate, put a cache (like Redis) in front of the database. Most popular links will be served straight from memory.</p>

      <blockquote>Start simple, measure, then scale the part that's actually slow.</blockquote>
    `,
  },
  {
    slug: "javascript-async-await",
    title: "Understanding async/await in JavaScript",
    date: "2026-11-12",
    tags: ["javascript", "frontend"],
    summary: "Promises, async functions, and the common mistakes to avoid.",
    body: `
      <p><code>async</code>/<code>await</code> is syntax on top of Promises that makes asynchronous code read like synchronous code.</p>

      <h2>The basics</h2>
      <pre><code>async function getUser(id) {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) throw new Error("Request failed");
  return res.json();
}</code></pre>

      <h2>Mistake: awaiting in a loop</h2>
      <p>This runs requests one after another, which is slow:</p>
      <pre><code>for (const id of ids) {
  users.push(await getUser(id));
}</code></pre>
      <p>Run them in parallel instead:</p>
      <pre><code>const users = await Promise.all(ids.map(getUser));</code></pre>

      <h2>Always handle errors</h2>
      <p>Wrap awaits in <code>try/catch</code>, or a rejected promise can go unnoticed.</p>
    `,
  },
  {
    slug: "code-review-checklist",
    title: "My Code Review Checklist",
    date: "2026-10-30",
    tags: ["productivity", "career"],
    summary: "What I look for when reviewing a pull request, and how to give useful feedback.",
    body: `
      <p>Good code reviews catch bugs, share knowledge, and keep a codebase healthy. Here's the checklist I use.</p>

      <h2>Correctness first</h2>
      <ul>
        <li>Does it do what the PR description says?</li>
        <li>Are edge cases handled (empty input, nulls, errors)?</li>
        <li>Are there tests, and do they test the right thing?</li>
      </ul>

      <h2>Then readability</h2>
      <ul>
        <li>Are names clear?</li>
        <li>Would a new teammate understand this in six months?</li>
      </ul>

      <h2>How to give feedback</h2>
      <blockquote>Comment on the code, not the person. Ask questions instead of making demands.</blockquote>
      <p>Prefix minor suggestions with <code>nit:</code> so the author knows they're optional.</p>
    `,
  },
  {
    slug: "docker-for-beginners",
    title: "Docker for Beginners: Your First Container",
    date: "2026-10-15",
    tags: ["devops", "docker"],
    summary: "What containers are, why they matter, and how to run your first one.",
    body: `
      <p>Docker packages your app and everything it needs into a <strong>container</strong> that runs the same way on every machine.</p>

      <h2>A minimal Dockerfile</h2>
      <pre><code>FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]</code></pre>

      <h2>Build and run</h2>
      <pre><code>docker build -t my-app .
docker run -p 3000:3000 my-app</code></pre>

      <p>Open <code>http://localhost:3000</code> and your app is running inside a container.</p>
    `,
  },
];
