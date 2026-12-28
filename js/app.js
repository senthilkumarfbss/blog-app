// ============================================================
// Blog app: a tiny client-side router that renders pages from
// the POSTS array in posts.js.
//
// Routes (hash-based, so it works by just opening index.html):
//   #/              -> list of posts (with search + tag filter)
//   #/post/<slug>   -> a single post
//   #/about         -> about page
// ============================================================

const app = document.getElementById("app");

// State for the post list page
let searchText = "";
let activeTag = null;

// ---------- Helpers ----------

function formatDate(isoDate) {
  return new Date(isoDate + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Rough reading time: ~200 words per minute
function readingTime(html) {
  const words = html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

function allTags() {
  return [...new Set(POSTS.flatMap((p) => p.tags))].sort();
}

function sortedPosts() {
  return [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
}

// ---------- Pages ----------

function renderHome() {
  const tagButtons = allTags()
    .map((t) => `<button class="tag ${t === activeTag ? "active" : ""}" data-tag="${t}">#${t}</button>`)
    .join("");

  app.innerHTML = `
    <section class="hero">
      <img class="hero-avatar" src="images/profile.jpg" alt="Photo of Senthilkumar Nanthagopal" />
      <div>
        <h1>Hi, I'm Senthilkumar Nanthagopal 👋</h1>
        <p>Tech lead at Fiserv with 12+ years of experience, focused on React and front-end development.
           I write about code, system design, and the tools that make developers' lives easier.
           <a href="#/about">More about me →</a></p>
      </div>
    </section>

    <section class="toolbar">
      <input id="search" class="search" type="search"
             placeholder="Search posts..." value="${escapeHtml(searchText)}" />
      <div class="tags">${tagButtons}</div>
    </section>

    <ul id="post-list" class="post-list"></ul>
  `;

  renderPostList();

  // Search box: re-filter as the user types
  const search = document.getElementById("search");
  search.addEventListener("input", (e) => {
    searchText = e.target.value;
    renderPostList();
  });

  // Tag buttons: click to filter, click again to clear
  app.querySelectorAll(".tag").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTag = activeTag === btn.dataset.tag ? null : btn.dataset.tag;
      renderHome();
    });
  });
}

function renderPostList() {
  const query = searchText.toLowerCase();
  const posts = sortedPosts().filter((p) => {
    const matchesTag = !activeTag || p.tags.includes(activeTag);
    const matchesText =
      p.title.toLowerCase().includes(query) ||
      p.summary.toLowerCase().includes(query);
    return matchesTag && matchesText;
  });

  const list = document.getElementById("post-list");

  if (posts.length === 0) {
    list.innerHTML = `<li class="empty">No posts found. Try a different search.</li>`;
    return;
  }

  list.innerHTML = posts
    .map(
      (p) => `
      <li class="post-card">
        <h2><a href="#/post/${p.slug}">${p.title}</a></h2>
        <div class="meta">${formatDate(p.date)} · ${readingTime(p.body)} min read</div>
        <p>${p.summary}</p>
        <div class="tags">${p.tags.map((t) => `<span class="tag">#${t}</span>`).join("")}</div>
      </li>`
    )
    .join("");
}

function renderPost(slug) {
  const post = POSTS.find((p) => p.slug === slug);

  if (!post) {
    app.innerHTML = `
      <section class="post">
        <h1>Post not found</h1>
        <p><a href="#/">← Back to all posts</a></p>
      </section>`;
    return;
  }

  document.title = `${post.title} — Dev Notes`;

  app.innerHTML = `
    <article class="post">
      <a href="#/" class="back-link">← All posts</a>
      <h1>${post.title}</h1>
      <div class="meta">${formatDate(post.date)} · ${readingTime(post.body)} min read</div>
      <div class="tags">${post.tags.map((t) => `<span class="tag">#${t}</span>`).join("")}</div>
      <div class="post-body">${post.body}</div>
    </article>
  `;
}

// ---------- About page data (edit these to update the About page) ----------

const PROFILE = {
  name: "Senthilkumar Nanthagopal",
  headline: "Tech Lead · Fiserv",
  linkedin: "https://www.linkedin.com/in/senthilkumar-nandagopal-1657a666/",
};

const HIGHLIGHTS = [
  { value: "12+", label: "Years in software" },
  { value: "React", label: "Front-end focus" },
  { value: "3", label: "Companies" },
];

const SKILL_GROUPS = [
  { title: "Front end", items: ["React", "Redux", "JavaScript", "TypeScript", "HTML", "CSS"] },
  { title: "Testing", items: ["Jest", "React Testing Library"] },
  { title: "Back end", items: ["C#", "Python", "gRPC"] },
  { title: "Cloud & tools", items: ["AWS (EC2, S3, SQS, CloudFormation, CloudWatch)", "GitHub", "JIRA", "Agile / Scrum"] },
];

// Newest first. "roles" lists promotions within the same company.
const EXPERIENCE = [
  {
    company: "Fiserv",
    period: "Aug 2022 – Present",
    roles: ["Tech Lead"],
    details: "Leading front-end development of React applications and guiding the engineering team.",
  },
  {
    company: "Thomson Reuters",
    period: "Apr 2019 – Jul 2022",
    roles: ["Senior Software Engineer"],
    details: "News Technology. Built React + Redux front ends for internal automation and news alerting platforms hosted on AWS.",
  },
  {
    company: "Fusion Biometrics and Software Solutions",
    period: "Dec 2014 – Mar 2019",
    roles: ["Senior Software Engineer (2018)", "Software Engineer (2015)", "Associate Software Engineer (2014)"],
    details: "Full-stack development of web applications with JavaScript and Microsoft technologies, from requirements and design through testing and release.",
  },
];

const PROJECTS = [
  {
    name: "Enhanced Automation Platform",
    company: "Thomson Reuters",
    stack: ["React", "Redux", "C#", "AWS", "Jest"],
    description:
      "A platform that runs many independent automations and publishes their output to a publication service. " +
      "I was involved from design through implementation, building the views for automations, schedules, tasks, " +
      "publications and logs, and shipping a new release every 3 weeks.",
  },
  {
    name: "Turbo",
    company: "Thomson Reuters",
    stack: ["React", "Redux", "Python", "gRPC", "AWS"],
    description:
      "Processes company news stories from many feeds and generates automatic alerts based on rules. " +
      "I built front-end modules for feed configuration and alert views, with unit tests for every component.",
  },
];

const AWARDS = [
  "Most Valuable Teammate, News Tech Department, Thomson Reuters",
  "Star Employee, Software Division, Fusion Biometrics and Software Solutions",
];

const EDUCATION = [
  { degree: "Master of Computer Applications (MCA)", school: "Sacred Heart College, Tirupattur", years: "2009 – 2012" },
  { degree: "B.Sc. Computer Science", school: "Sri Vidya Mandir Arts & Science College, Uthangarai", years: "2006 – 2009" },
];

const LANGUAGES = ["English", "Tamil", "Kannada (spoken)"];

function renderAbout() {
  const tagList = (items) => items.map((s) => `<span class="tag">${s}</span>`).join("");

  app.innerHTML = `
    <section class="about">
      <div class="profile">
        <img class="avatar" src="images/profile.jpg" alt="Photo of ${PROFILE.name}" />
        <div>
          <h1>${PROFILE.name}</h1>
          <p class="meta">${PROFILE.headline}</p>
          <a class="button" href="${PROFILE.linkedin}" target="_blank" rel="noopener">Connect on LinkedIn →</a>
        </div>
      </div>

      <p>I'm a software engineer with over 12 years of experience building web applications.
         I started my career as a full-stack developer, working with JavaScript and Microsoft technologies
         across the whole lifecycle: requirements, design, coding, testing and release.
         Over time I moved toward the front end, and for the last several years I've focused on building
         React applications. Since August 2022 I have been a tech lead at Fiserv.</p>
      <p>I enjoy working in Agile teams, writing well-tested components, and turning user feedback into
         frequent releases. This blog is where I write down what I learn so I (and maybe you) can find it later.</p>

      <div class="stats">
        ${HIGHLIGHTS.map((h) => `
          <div class="stat"><strong>${h.value}</strong><span>${h.label}</span></div>`).join("")}
      </div>

      <h2>Experience</h2>
      <ol class="timeline">
        ${EXPERIENCE.map((job) => `
          <li>
            <div class="timeline-head">
              <h3>${job.company}</h3>
              <span class="meta">${job.period}</span>
            </div>
            <div class="role">${job.roles.join(" → ")}</div>
            <p>${job.details}</p>
          </li>`).join("")}
      </ol>

      <h2>Selected projects</h2>
      <div class="projects">
        ${PROJECTS.map((p) => `
          <div class="project-card">
            <h3>${p.name}</h3>
            <div class="meta">${p.company}</div>
            <p>${p.description}</p>
            <div class="tags">${tagList(p.stack)}</div>
          </div>`).join("")}
      </div>

      <h2>Skills</h2>
      ${SKILL_GROUPS.map((g) => `
        <h3 class="skill-title">${g.title}</h3>
        <div class="skills">${tagList(g.items)}</div>`).join("")}

      <h2>Awards</h2>
      <ul class="plain-list">
        ${AWARDS.map((a) => `<li>🏆 ${a}</li>`).join("")}
      </ul>

      <h2>Education</h2>
      <ul class="plain-list">
        ${EDUCATION.map((e) => `
          <li><strong>${e.degree}</strong><br />
              <span class="meta">${e.school} · ${e.years}</span></li>`).join("")}
      </ul>

      <h2>Languages</h2>
      <div class="skills">${tagList(LANGUAGES)}</div>

      <h2>Get in touch</h2>
      <p>The best way to reach me is on <a href="${PROFILE.linkedin}" target="_blank" rel="noopener">LinkedIn</a>.</p>
    </section>
  `;
}

// ---------- Router ----------

function router() {
  const hash = location.hash || "#/";
  document.title = "Dev Notes — A Software Engineer's Blog";
  window.scrollTo(0, 0);

  if (hash.startsWith("#/post/")) {
    renderPost(decodeURIComponent(hash.slice("#/post/".length)));
  } else if (hash === "#/about") {
    renderAbout();
  } else {
    renderHome();
  }
}

// ---------- Dark mode ----------

function setupTheme() {
  const toggle = document.getElementById("theme-toggle");
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  const apply = (theme) => {
    document.documentElement.dataset.theme = theme;
    toggle.textContent = theme === "dark" ? "☀️" : "🌙";
  };

  apply(saved || (prefersDark ? "dark" : "light"));

  toggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    apply(next);
  });
}

// ---------- Start ----------

document.getElementById("year").textContent = new Date().getFullYear();
setupTheme();
window.addEventListener("hashchange", router);
router();
