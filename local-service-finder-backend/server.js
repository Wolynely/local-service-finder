// ============================================================
//  VERDE BLOG — Node.js / Express Backend
//  File: blog-backend/server.js
//  Run:  npm run dev   (uses nodemon)
//        npm start     (production)
// ============================================================

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.send("ARSENAL ARE THE CHAMPIONS OF PREMIER LEAGUE");
});

app.listen(1002, () => {
  console.log("Server running on port 1001");
});
const PORT = process.env.PORT || 1001;

// ─── Middleware ───────────────────────────────────────────────
app.use(cors());                        // allow frontend on a different port
app.use(express.json());                // parse JSON request bodies
app.use(express.urlencoded({ extended: true }));

// ─── In-memory "database" (replace with real DB later) ───────
const users = [];   // { id, name, email, password, country, city, createdAt }
let nextUserId = 1;

// ─── Helper ───────────────────────────────────────────────────
function findUser(email) {
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

// ─── DATA: Departments & Articles ─────────────────────────────
const DEPARTMENTS = [
  { id: "technology",   name: "Technology",     icon: "💻", subs: ["AI News","Programming Tutorials","Cybersecurity","Gadgets Reviews","Software Updates","Web Development","Mobile Apps"] },
  { id: "sports",       name: "Sports",          icon: "⚽", subs: ["Football","Basketball","Tennis","Formula 1","Esports","Match Highlights","Live Scores","Transfer News"] },
  { id: "gaming",       name: "Gaming",          icon: "🎮", subs: ["PC Games","Mobile Games","Gaming News","Esports Tournaments","Game Reviews","Gaming Setups"] },
  { id: "entertainment",name: "Entertainment",   icon: "🎬", subs: ["Movies","Music","Celebrities","K-Dramas","Netflix Series","TV Shows","Viral Trends"] },
  { id: "business",     name: "Business",        icon: "📈", subs: ["Online Business","Marketing","Startups","Finance","Investment Tips","Entrepreneurship"] },
  { id: "lifestyle",    name: "Lifestyle",       icon: "✨", subs: ["Productivity","Fashion","Motivation","Daily Habits","Self Improvement","Social Life"] },
  { id: "education",    name: "Education",       icon: "🎓", subs: ["Coding Lessons","School Tips","Online Courses","Study Guides","Exam Preparation"] },
  { id: "fitness",      name: "Fitness & Health",icon: "💪", subs: ["Workouts","Nutrition","Healthy Lifestyle","Fitness Challenges","Gym Tips"] },
  { id: "travel",       name: "Travel",          icon: "✈️", subs: ["Tourist Destinations","Hotels","Travel Tips","Adventure Stories","City Guides"] },
  { id: "political",    name: "Political News",  icon: "🌐", subs: ["World Politics","Election Updates","Government News","International Relations","Breaking Political News","Political Analysis","Economic Policies"] },
];

const ARTICLE_TITLES = {
  technology:   ["GPT-5 Arrives and Rewrites the Rules of AI","Top 10 Programming Languages in 2026","How Quantum Computing Will Transform Cybersecurity","New Foldable Smartphones Change Mobile Experience","Web Development Trends Every Developer Should Know","AI-Powered Code Reviews Are Now Industry Standard","5G and Beyond: What the Next Generation Looks Like"],
  sports:       ["Champions League Final: A Night to Remember","NBA Playoffs 2026: Who Reaches the Finals?","Wimbledon 2026: New Stars on Centre Court","Formula 1: New Technical Regulations Shake Things Up","Esports Viewership Surpasses Traditional Sports in 2026","Transfer Window: The Biggest Moves of the Season","Live: World Cup Qualifier Results"],
  gaming:       ["The 10 Most Anticipated PC Games of 2026","Mobile Gaming Revenue Hits Record $100 Billion","How AI Is Changing Game Development Forever","Esports World Championship Recap","Best Gaming Setups Reviewed by Pros","Game of the Year 2026: The Contenders"],
  entertainment:["Best Movies of 2026 So Far","K-Drama Season: The Shows Taking Over the World","Streaming Wars: Netflix vs Disney+ vs Prime","Top Albums That Defined the First Half of 2026","Celebrity News Roundup: April 2026","Viral Trends: What the Internet Can't Stop Talking About"],
  business:     ["How to Build a Profitable Online Business in 2026","Top 10 Startups to Watch This Year","Marketing Strategies That Actually Work in the AI Era","Investment Opportunities in Emerging Markets","Entrepreneurship: The Road Less Traveled","Global Finance Report: Q1 2026 Analysis"],
  lifestyle:    ["10 Productivity Habits That Changed My Life","Fashion Forward: Spring/Summer 2026 Trends","Motivation 101: How to Stay Driven Every Day","Building Better Daily Habits in 30 Days","The Science of Self-Improvement","Social Life in the Digital Age"],
  education:    ["Learn to Code in 2026: The Complete Roadmap","Best Online Platforms to Study for Free","Study Smarter: Techniques Backed by Science","Preparing for International Exams: Expert Tips","How AI Is Transforming Education Worldwide","School Tips Every Student Needs to Know"],
  fitness:      ["Full Body Workout Plan for Beginners","Nutrition Guide: What to Eat Before and After Training","The Fitness Challenge That Went Viral on Social Media","Gym Tips from Olympic Athletes","Healthy Lifestyle: A 30-Day Reset Plan","The Science of Muscle Building Explained"],
  travel:       ["Top 10 Tourist Destinations for 2026","Budget Travel: See the World Without Breaking the Bank","Luxury Hotels Worth Every Dollar","Adventure Stories: Solo Trekking in Patagonia","City Guide: Exploring Kigali, Rwanda","Hidden Gems of Southeast Asia"],
  political:    ["Global Summit 2026: What World Leaders Agreed On","Election Updates: Key Races to Watch in 2026","How Economic Policies Are Reshaping Global Trade","International Relations: New Alliances Forming","Breaking: Major Policy Shift Announced","Political Analysis: The Changing Face of Democracy"],
};

const IMAGES = {
  technology:   ["https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80","https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=80","https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80","https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=600&q=80"],
  sports:       ["https://images.unsplash.com/photo-1540747913346-19212a4a6f55?w=600&q=80","https://images.unsplash.com/photo-1546519638405-a0c232dd226b?w=600&q=80","https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80"],
  gaming:       ["https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&q=80","https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&q=80","https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=600&q=80"],
  entertainment:["https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&q=80","https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80","https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&q=80"],
  business:     ["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80","https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80","https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80"],
  lifestyle:    ["https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80","https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80"],
  education:    ["https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80","https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80"],
  fitness:      ["https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80","https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80"],
  travel:       ["https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=600&q=80","https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80","https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80"],
  political:    ["https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=600&q=80","https://images.unsplash.com/photo-1588359348347-9bc6cbbb689e?w=600&q=80"],
};

const EXCERPTS = [
  "Discover how recent breakthroughs are reshaping entire industries and what it means for you in everyday life.",
  "Expert analysts break down the numbers and trends that will define the coming months worldwide.",
  "A comprehensive look at the developments that have captured the attention of millions globally.",
  "From grassroots movements to headline events, we cover everything you need to stay informed.",
  "In-depth reporting and analysis from our global network of correspondents and subject-matter experts.",
  "The story behind the story — what the mainstream media isn't telling you about this week's biggest events.",
  "Our editors pick the most important stories across every category so you never miss a beat.",
];

const DATES = ["Apr 29, 2026","Apr 28, 2026","Apr 27, 2026","Apr 26, 2026","Apr 25, 2026","Apr 24, 2026"];

function generateArticles(deptId, count = 6) {
  const dept  = DEPARTMENTS.find((d) => d.id === deptId);
  const titles = ARTICLE_TITLES[deptId] || ARTICLE_TITLES.technology;
  const imgs   = IMAGES[deptId]         || IMAGES.technology;

  return Array.from({ length: count }, (_, i) => ({
    id:       `${deptId}-${i}`,
    dept:     deptId,
    deptName: dept ? dept.name : deptId,
    cat:      dept ? dept.subs[i % dept.subs.length] : deptId,
    title:    titles[i % titles.length],
    excerpt:  EXCERPTS[i % EXCERPTS.length],
    img:      imgs[i % imgs.length],
    date:     DATES[i % DATES.length],
    readTime: `${(i % 8) + 3} min read`,
    views:    `${((i + 1) * 137 + 200).toLocaleString()} views`,
  }));
}

// ─── TRENDING DATA ─────────────────────────────────────────────
const TRENDING = [
  { title: "GPT-5 Launch Breaks Internet Records",         cat: "Technology",     dept: "technology",    views: "2.4M" },
  { title: "Champions League Final: Real Madrid vs Man City", cat: "Sports",      dept: "sports",        views: "1.8M" },
  { title: "Netflix New Series Dominates Global Charts",   cat: "Entertainment",  dept: "entertainment", views: "1.5M" },
  { title: "Bitcoin Hits New All-Time High in 2026",       cat: "Business",       dept: "business",      views: "1.2M" },
  { title: "World Cup 2026 Group Stage Results",           cat: "Sports",         dept: "sports",        views: "1.1M" },
  { title: "New Foldable iPhone Review",                   cat: "Technology",     dept: "technology",    views: "980K" },
  { title: "Global Summit 2026: Key Decisions Made",       cat: "Political News", dept: "political",     views: "870K" },
  { title: "K-Drama Record: 50M Global Viewers",          cat: "Entertainment",  dept: "entertainment", views: "760K" },
  { title: "Top 10 Cities to Visit in 2026",              cat: "Travel",         dept: "travel",        views: "680K" },
  { title: "Best Programming Languages to Learn Now",     cat: "Technology",     dept: "technology",    views: "620K" },
  { title: "Major Transfer: Footballer Signs Record Deal", cat: "Sports",         dept: "sports",        views: "580K" },
  { title: "Fitness Challenge Sweeps Social Media",        cat: "Fitness & Health", dept: "fitness",     views: "510K" },
];

// ============================================================
//  API ROUTES
// ============================================================

// ── Health check ────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "VERDE BLOG API is running 🟢", port: PORT });
});

// ── AUTH: Sign Up ───────────────────────────────────────────
// POST /api/auth/signup
// Body: { name, email, password, country, city }
app.post("/api/auth/signup", (req, res) => {
  const { name, email, password, country = "", city = "" } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: "Name, email and password are required." });
  }

  if (findUser(email)) {
    return res.status(409).json({ success: false, message: "An account with this email already exists." });
  }

  const newUser = {
    id: nextUserId++,
    name,
    email: email.toLowerCase(),
    password,          // ⚠️  Hash this with bcrypt before going to production!
    country,
    city,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);

  const { password: _pw, ...safeUser } = newUser;   // never return password
  res.status(201).json({ success: true, message: "Account created successfully.", user: safeUser });
});

// ── AUTH: Sign In ───────────────────────────────────────────
// POST /api/auth/signin
// Body: { email, password }
app.post("/api/auth/signin", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Email and password are required." });
  }

  const user = findUser(email);

  if (!user || user.password !== password) {
    return res.status(401).json({ success: false, message: "Invalid email or password." });
  }

  const { password: _pw, ...safeUser } = user;
  res.json({ success: true, message: "Signed in successfully.", user: safeUser });
});

// ── AUTH: Update Profile / Settings ────────────────────────
// PUT /api/auth/update
// Body: { email, name, country, city }
app.put("/api/auth/update", (req, res) => {
  const { email, name, country, city } = req.body;

  if (!email) {
    return res.status(400).json({ success: false, message: "Email is required to identify the user." });
  }

  const user = findUser(email);
  if (!user) {
    return res.status(404).json({ success: false, message: "User not found." });
  }

  if (name)    user.name    = name;
  if (country !== undefined) user.country = country;
  if (city    !== undefined) user.city    = city;

  const { password: _pw, ...safeUser } = user;
  res.json({ success: true, message: "Profile updated successfully.", user: safeUser });
});

// ── DEPARTMENTS ─────────────────────────────────────────────
// GET /api/departments
app.get("/api/departments", (req, res) => {
  const result = DEPARTMENTS.map((d) => ({
    ...d,
    articleCount: (ARTICLE_TITLES[d.id] || []).length,
  }));
  res.json({ success: true, departments: result });
});

// GET /api/departments/:id
app.get("/api/departments/:id", (req, res) => {
  const dept = DEPARTMENTS.find((d) => d.id === req.params.id);
  if (!dept) {
    return res.status(404).json({ success: false, message: "Department not found." });
  }
  res.json({ success: true, department: dept });
});

// ── ARTICLES ────────────────────────────────────────────────
// GET /api/articles
// Query params: dept, sub, limit (default 6), page (default 1)
app.get("/api/articles", (req, res) => {
  const { dept, sub, limit = 6, page = 1 } = req.query;

  let articles = [];

  if (dept) {
    articles = generateArticles(dept, Math.max(+limit * +page, 12));
  } else {
    // Mix articles from all departments
    DEPARTMENTS.forEach((d) => articles.push(...generateArticles(d.id, 2)));
  }

  // Filter by sub-category
  if (sub) {
    articles = articles.map((a) => ({ ...a, cat: sub }));
  }

  // Paginate
  const start = (+page - 1) * +limit;
  const paginated = articles.slice(start, start + +limit);

  res.json({
    success: true,
    total: articles.length,
    page: +page,
    limit: +limit,
    articles: paginated,
  });
});

// GET /api/articles/:id   (format: "technology-0")
app.get("/api/articles/:id", (req, res) => {
  const [deptId, idxStr] = req.params.id.split("-");
  const idx = parseInt(idxStr, 10);

  const dept = DEPARTMENTS.find((d) => d.id === deptId);
  if (!dept || isNaN(idx)) {
    return res.status(404).json({ success: false, message: "Article not found." });
  }

  const articles = generateArticles(deptId, Math.max(idx + 1, 6));
  const article  = articles[idx];

  if (!article) {
    return res.status(404).json({ success: false, message: "Article not found." });
  }

  // Full body content for article detail page
  article.body = `
    <p>${article.excerpt} This comprehensive report brings you everything you need to know about the latest developments in this rapidly evolving space.</p>
    <h3>What's Happening</h3>
    <p>Our team of global correspondents has been tracking this story since its earliest developments. The implications span multiple industries, geographies, and communities around the world.</p>
    <blockquote>"The developments we're seeing right now represent a fundamental shift in how we understand and interact with this domain. The next twelve months will be decisive." — Global Affairs Correspondent</blockquote>
    <h3>Key Takeaways</h3>
    <p>At its core, this story reflects broader trends that VERDE BLOG has been reporting on throughout 2026. From the grassroots to the halls of power, people are paying attention.</p>
    <h3>What Comes Next</h3>
    <p>The coming weeks will be critical. Watch for our ongoing coverage in the <strong>${dept.name}</strong> department.</p>
  `;

  // Related articles
  const related = generateArticles(deptId, 3).filter((a) => a.id !== article.id);
  article.related = related;

  res.json({ success: true, article });
});

// ── TRENDING ────────────────────────────────────────────────
// GET /api/trending
app.get("/api/trending", (req, res) => {
  res.json({ success: true, trending: TRENDING });
});

// ── SEARCH ──────────────────────────────────────────────────
// GET /api/search?q=keyword&limit=8
app.get("/api/search", (req, res) => {
  const { q = "", limit = 8 } = req.query;
  const query = q.toLowerCase().trim();

  if (!query) {
    return res.json({ success: true, results: [] });
  }

  const allArticles = [];
  DEPARTMENTS.forEach((d) => allArticles.push(...generateArticles(d.id, 4)));

  const results = allArticles
    .filter(
      (a) =>
        a.title.toLowerCase().includes(query) ||
        a.cat.toLowerCase().includes(query) ||
        a.deptName.toLowerCase().includes(query)
    )
    .slice(0, +limit);

  res.json({ success: true, results });
});

// ── DASHBOARD ───────────────────────────────────────────────
// GET /api/dashboard
// Returns stats + recently read articles (demo data)
app.get("/api/dashboard", (req, res) => {
  const stats = {
    articlesRead:    1247,
    bookmarks:       48,
    deptsFollowed:   10,
    minutesReading:  2391,
  };

  const recentDepts = ["technology", "sports", "entertainment", "business", "gaming"];
  const recentArticles = [];
  recentDepts.forEach((d) => recentArticles.push(...generateArticles(d, 2)));

  res.json({
    success: true,
    stats,
    recentArticles: recentArticles.slice(0, 6),
  });
});

// ── 404 catch-all ───────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.path} not found.` });
});

// ── Start server ────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✅  VERDE BLOG backend running at http://localhost:${PORT}\n`);
  console.log("  Available routes:");
  console.log("  GET  /api/departments");
  console.log("  GET  /api/departments/:id");
  console.log("  GET  /api/articles?dept=&sub=&limit=&page=");
  console.log("  GET  /api/articles/:id");
  console.log("  GET  /api/trending");
  console.log("  GET  /api/search?q=");
  console.log("  GET  /api/dashboard");
  console.log("  POST /api/auth/signup");
  console.log("  POST /api/auth/signin");
  console.log("  PUT  /api/auth/update\n");
});