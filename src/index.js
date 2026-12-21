const DUMMY_PROJECTS = [
  {
    slug: "rattle-prompt-studio",
    title: "Rattle Prompt Studio",
    tagline: "Visual prompt engineering and syntax validator for Rattle language pipelines.",
    url: "https://that.dev/p/rattle-prompt-studio",
    github_url: "https://github.com",
    category: "dev_tool",
    category_label: "Dev Tool",
    pricing_model: "free",
    pricing_label: "Free",
    badge_text: "Trending #1",
    featured: true,
    upvotes_count: 42,
    published_at: "2026-12-20T10:00:00Z",
    icon_url: "https://that.dev/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsiZGF0YSI6OCwicHVyIjoiYmxvYl9pZCJ9fQ==--bc5c25f929d5ef0dcfc19ca0b9d99e753c2b435e/project_icon.webp",
    stack: ["Rattle", "Cloudflare", "TypeScript", "AI Language"],
    maker: {
      handle: "jian",
      name: "Zhang Jian",
      role: "Full-stack Developer & AI Builder",
      bio: "Crafting modern developer tools and AI twin systems.",
      avatar_url: "https://that.dev/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsiZGF0YSI6MSwicHVyIjoiYmxvYl9pZCJ9fQ==--fd6f5733665a4e7ec06eb4b4ad35428ae65f1fc8/avatar.webp",
      url: "https://that.dev/jian"
    }
  },
  {
    slug: "is-bio",
    title: "is.bio",
    tagline: "Turn your bio into an intelligent service with an autonomous AI digital twin runtime.",
    url: "https://is.bio",
    github_url: null,
    category: "saas",
    category_label: "SaaS",
    pricing_model: "paid",
    pricing_label: "Paid",
    badge_text: "Featured",
    featured: true,
    upvotes_count: 28,
    published_at: "2026-12-17T08:19:25Z",
    icon_url: "https://that.dev/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsiZGF0YSI6OSwicHVyIjoiYmxvYl9pZCJ9fQ==--de612570b15d2e112a15422354699bf450decccb/project_icon.webp",
    stack: ["Rattle", "Cloudflare", "Ruby on Rails", "AI"],
    maker: {
      handle: "jian",
      name: "Zhang Jian",
      role: "Ruby, Python, React Full-stack Developer",
      bio: "Gaming addiction recovery expert. Website entrepreneur.",
      avatar_url: "https://that.dev/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsiZGF0YSI6MSwicHVyIjoiYmxvYl9pZCJ9fQ==--fd6f5733665a4e7ec06eb4b4ad35428ae65f1fc8/avatar.webp",
      url: "https://that.dev/jian"
    }
  },
  {
    slug: "syntax-agent",
    title: "SyntaxAgent Docs AI",
    tagline: "Autonomous Rattle syntax parser & real-time documentation generator for LLM SDKs.",
    url: "https://that.dev/p/syntax-agent",
    github_url: "https://github.com",
    category: "ai",
    category_label: "AI",
    pricing_model: "freemium",
    pricing_label: "Freemium",
    badge_text: "New",
    featured: false,
    upvotes_count: 19,
    published_at: "2026-12-18T14:30:00Z",
    icon_url: "",
    stack: ["Rattle", "Python", "Language Docs", "Syntax"],
    maker: {
      handle: "alex-ai",
      name: "Alex Rivera",
      role: "Compilers & AI Systems",
      bio: "Building next-gen DSLs and domain specific language tooling.",
      avatar_url: "",
      url: "https://that.dev"
    }
  }
];

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === "/healthz") {
      return new Response("OK", { status: 200 });
    }

    if (url.pathname === "/api/projects") {
      const data = await getProjectsData();
      return new Response(JSON.stringify(data), {
        headers: { "Content-Type": "application/json; charset=utf-8" }
      });
    }

    const projects = await getProjectsData();
    const html = renderPage(projects);

    return new Response(html, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=60, s-maxage=300"
      }
    });
  }
};

async function getProjectsData() {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2000);
    const resp = await fetch("https://that.dev/api/v1/projects.json?limit=10", {
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; RattleBot/1.0; +https://rattle-ai.com)"
      }
    });
    clearTimeout(timeout);

    if (resp.ok) {
      const json = await resp.json();
      if (Array.isArray(json.data) && json.data.length > 0) {
        // Filter or prioritize projects having Rattle or return fetched items supplemented by dummy
        const fetched = json.data;
        return mergeProjects(fetched);
      }
    }
  } catch (err) {
    // Fallback to curated dummy projects
  }
  return DUMMY_PROJECTS;
}

function mergeProjects(liveProjects) {
  // Check if live has Rattle stack
  const liveWithRattle = liveProjects.filter(p => 
    p.stack && p.stack.some(s => s.toLowerCase().includes("rattle"))
  );
  if (liveWithRattle.length > 0) {
    return liveWithRattle;
  }
  // Otherwise display curated dummy Rattle projects alongside live ones
  return [DUMMY_PROJECTS[0], ...liveProjects.slice(0, 4)];
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderProjectRow(project, rank) {
  const iconHtml = project.icon_url
    ? `<img src="${escapeHtml(project.icon_url)}" alt="${escapeHtml(project.title)}" width="56" height="56" loading="lazy" class="w-full h-full object-cover">`
    : `<div class="w-full h-full flex items-center justify-center font-black text-xl text-emerald-600 bg-emerald-50">${escapeHtml(project.title.slice(0, 2).toUpperCase())}</div>`;

  const badgeHtml = project.badge_text
    ? `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/90">${escapeHtml(project.badge_text)}</span>`
    : "";

  const pricingBadgeHtml = project.pricing_label
    ? `<span class="px-2 py-0.5 rounded-full font-medium border bg-indigo-50 text-indigo-700 border-indigo-200/90">${escapeHtml(project.pricing_label)}</span>`
    : "";

  const categoryBadgeHtml = project.category_label
    ? `<span class="px-2 py-0.5 rounded-full font-medium border bg-slate-100 text-slate-700 border-slate-200">${escapeHtml(project.category_label)}</span>`
    : "";

  const stacksHtml = (project.stack || []).slice(0, 4).map(st => `
    <span class="px-2 py-0.5 rounded-md font-mono bg-slate-50 text-slate-600 border border-slate-200/80">
      ${escapeHtml(st)}
    </span>
  `).join("");

  const makerAvatar = project.maker?.avatar_url
    ? `<img src="${escapeHtml(project.maker.avatar_url)}" alt="${escapeHtml(project.maker.name || 'Maker')}" width="38" height="38" loading="lazy" class="w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0">`
    : `<div class="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 font-bold text-xs flex items-center justify-center shrink-0">${escapeHtml((project.maker?.name || 'M').slice(0, 1))}</div>`;

  const makerUrl = project.maker?.url || `https://that.dev/${project.maker?.handle || ''}`;

  return `
    <li class="group list-row relative bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs hover:shadow-md hover:border-emerald-500/60 transition-all duration-150 flex flex-col md:flex-row md:items-center justify-between gap-4">
      
      <!-- Left + Center: Rank + Logo + 3-Line Project Content -->
      <div class="flex items-center gap-3.5 sm:gap-4 min-w-0 flex-1">
        <!-- Rank Indicator -->
        <div class="shrink-0 flex items-center justify-center">
          <div class="w-7 h-7 rounded-lg ${rank === 1 ? 'bg-amber-500 ring-amber-100' : (rank === 2 ? 'bg-slate-500 ring-slate-100' : 'bg-emerald-600 ring-emerald-100')} text-white font-extrabold text-xs flex items-center justify-center shadow-xs ring-2" title="Rank #${rank}">
            ${rank}
          </div>
        </div>

        <!-- Project Logo/Glyph -->
        <a href="${escapeHtml(project.url || '#')}" target="_blank" rel="noopener noreferrer" class="w-12 h-12 sm:w-14 sm:h-14 rounded-xl border flex items-center justify-center shrink-0 overflow-hidden shadow-2xs group-hover:scale-105 transition-transform duration-200 bg-indigo-50 text-indigo-600 border-indigo-200/80" title="Visit ${escapeHtml(project.title)}">
          ${iconHtml}
        </a>

        <!-- Middle 3-line info block -->
        <div class="min-w-0 flex-1">
          <!-- Line 1: Title + Direct Link Icon + Badge -->
          <div class="flex items-center gap-2 flex-wrap">
            <h3 class="text-base sm:text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors truncate">
              <a href="${escapeHtml(project.url || '#')}" target="_blank" rel="noopener noreferrer" class="hover:underline flex items-center gap-1.5">
                ${escapeHtml(project.title)}
                <svg class="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-500 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                </svg>
              </a>
            </h3>
            ${badgeHtml}
          </div>

          <!-- Line 2: Tagline -->
          <p class="text-xs sm:text-sm text-slate-600 line-clamp-1 mt-0.5 leading-snug">
            ${escapeHtml(project.tagline)}
          </p>

          <!-- Line 3: Meta badges + Tech Stacks -->
          <div class="flex items-center gap-2 mt-2 flex-wrap text-xs">
            ${pricingBadgeHtml}
            ${categoryBadgeHtml}
            ${stacksHtml}
            <span class="text-slate-400 flex items-center gap-1 font-mono pl-1 text-[11px]">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              ${escapeHtml(project.upvotes_count || 0)}
            </span>
          </div>
        </div>
      </div>

      <!-- Right Area: Highlighted Maker Showcase + Upvote Action Button -->
      <div class="flex items-center justify-between md:justify-end gap-3.5 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
        
        <!-- Distinct Maker Profile Highlight Block -->
        <a href="${escapeHtml(makerUrl)}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2.5 p-2 rounded-xl bg-slate-50/80 hover:bg-slate-100/90 border border-slate-200/70 transition-all max-w-[220px] sm:max-w-[260px] group/maker" title="View Maker ${escapeHtml(project.maker?.name || 'Maker')}">
          ${makerAvatar}
          <div class="min-w-0 text-left leading-tight">
            <div class="flex items-center gap-1">
              <span class="text-xs font-bold text-slate-800 group-hover/maker:text-emerald-700 truncate">${escapeHtml(project.maker?.name || 'Builder')}</span>
              <span class="text-[10px] font-mono text-slate-400 truncate">@${escapeHtml(project.maker?.handle || 'builder')}</span>
            </div>
            <div class="text-[10px] text-slate-500 font-medium truncate mt-0.5">${escapeHtml(project.maker?.role || 'Creator')}</div>
            <div class="text-[10px] text-slate-400 truncate mt-0.5">${escapeHtml(project.maker?.bio || 'Building with Rattle')}</div>
          </div>
        </a>

        <!-- Upvote Action Pill -->
        <a href="${escapeHtml(project.url || 'https://that.dev')}" target="_blank" rel="noopener noreferrer" class="flex flex-col items-center justify-center w-12 sm:w-14 py-2 sm:py-2.5 rounded-xl border border-slate-200/90 bg-white hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700 text-slate-700 transition-all shadow-2xs group/vote shrink-0" title="Upvote on that.dev">
          <svg class="w-3.5 h-3.5 text-slate-400 group-hover/vote:text-emerald-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 15l7-7 7 7"/>
          </svg>
          <span class="font-bold text-xs sm:text-sm font-mono mt-0.5 text-slate-800 group-hover/vote:text-emerald-700">
            ${escapeHtml(project.upvotes_count || 0)}
          </span>
        </a>
      </div>
    </li>
  `;
}

function renderPage(projects) {
  const projectListHtml = projects.map((p, idx) => renderProjectRow(p, idx + 1)).join("\n");

  return `<!DOCTYPE html>
<html lang="en" class="h-full bg-slate-50">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Rattle AI — Docs, Syntax, Language & AI Product Launchpad</title>
  <meta name="description" content="Rattle AI is the official launchpad and showcase for products built with the Rattle language & AI stack. Ship once, dual-feature on that.dev and rattle-ai.com.">
  <meta name="keywords" content="docs, syntax, lang, language, ai, product, project, launch, rattle, rattle-ai">
  
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://rattle-ai.com/">
  <meta property="og:title" content="Rattle AI — The AI Product & Syntax Language Launchpad">
  <meta property="og:description" content="Discover AI products powered by Rattle. Publish on that.dev with the Rattle stack to gain instant dual distribution.">
  <meta name="twitter:card" content="summary_large_image">
  
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace']
          }
        }
      }
    }
  </script>
  <style>
    .code-glow {
      box-shadow: 0 0 50px -10px rgba(16, 185, 129, 0.15);
    }
  </style>
</head>
<body class="min-h-full flex flex-col text-slate-800 antialiased selection:bg-emerald-500 selection:text-white">

  <!-- Top Announcement Bar -->
  <header class="border-b border-emerald-500/20 bg-emerald-950 text-emerald-200 text-xs py-2 px-4">
    <div class="max-w-6xl mx-auto flex items-center justify-between flex-wrap gap-2">
      <div class="flex items-center gap-2">
        <span class="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Dual-Launch Enabled</span>
        <span>Submit on <strong class="text-white">that.dev</strong> with tech stack <code class="text-emerald-400 font-mono font-bold bg-emerald-900/50 px-1 py-0.5 rounded">Rattle</code> — automatically indexed here!</span>
      </div>
      <div class="flex items-center gap-3">
        <a href="https://that.dev/learn/rattle" target="_blank" rel="noopener noreferrer" class="text-emerald-300 hover:text-white underline font-semibold flex items-center gap-1">
          Learn Rattle & Playground &rarr;
        </a>
        <a href="https://that.dev/dash" target="_blank" rel="noopener noreferrer" class="text-white hover:text-emerald-300 underline font-semibold flex items-center gap-1">
          Publish Project &rarr;
        </a>
      </div>
    </div>
  </header>

  <!-- Main Navigation -->
  <nav class="bg-white/80 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-40">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <a href="/" class="flex items-center gap-2.5">
          <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-sm font-black text-lg">
            ⚡
          </div>
          <div>
            <span class="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900">Rattle<span class="text-emerald-600 font-black">.ai</span></span>
          </div>
        </a>
        <div class="hidden md:flex items-center gap-1 ml-6 text-xs text-slate-500 font-mono bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200/60">
          <a href="https://rattle.page" target="_blank" rel="noopener noreferrer" class="hover:text-emerald-600 transition-colors">syntax</a> &bull; 
          <a href="https://that.dev/learn/rattle" target="_blank" rel="noopener noreferrer" class="hover:text-emerald-600 transition-colors">learn</a> &bull; 
          <a href="https://rattle.page" target="_blank" rel="noopener noreferrer" class="hover:text-emerald-600 transition-colors">docs</a> &bull; 
          <span>launchpad</span>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <a href="#projects" class="text-sm font-medium text-slate-600 hover:text-slate-900 hidden sm:inline-block">
          Showcase
        </a>
        <a href="https://that.dev/learn/rattle" target="_blank" rel="noopener noreferrer" class="text-sm font-medium text-slate-600 hover:text-slate-900 hidden md:inline-flex items-center gap-1">
          <span>Rattle Playground</span>
          <span class="text-[10px] px-1.5 py-0.2 font-mono font-bold rounded bg-amber-100 text-amber-800">Learn</span>
        </a>
        <a href="https://rattle.page" target="_blank" rel="noopener noreferrer" class="text-sm font-medium text-slate-600 hover:text-slate-900 hidden sm:inline-flex items-center gap-1">
          <span>Syntax & Docs</span>
          <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
        </a>
        <a href="https://that.dev/dash" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition-colors">
          <span>Publish via that.dev</span>
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
          </svg>
        </a>
      </div>
    </div>
  </nav>

  <!-- Hero Section -->
  <main class="flex-1">
    <section class="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 border-b border-slate-200/80 bg-gradient-to-b from-white via-slate-50 to-slate-100">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        <div class="max-w-3xl">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold mb-6">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Rattle Language & AI Product Launchpad
          </div>
          
          <h1 class="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-tight leading-[1.12]">
            Launch your <span class="text-emerald-600 underline decoration-emerald-300 decoration-wavy decoration-2">Rattle AI</span> products to the world.
          </h1>

          <p class="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            Rattle delivers structured <a href="https://rattle.page" target="_blank" rel="noopener noreferrer" class="text-emerald-700 font-semibold underline decoration-emerald-300">syntax</a>, expressive <a href="https://that.dev/learn/rattle" target="_blank" rel="noopener noreferrer" class="text-emerald-700 font-semibold underline decoration-emerald-300">language paradigms</a>, and lightning-fast developer execution for AI applications. Ship your Rattle-powered project once — gain continuous visibility on both <strong class="text-slate-900">that.dev</strong> and <strong class="text-slate-900">rattle-ai.com</strong>.
          </p>

          <!-- Action buttons CTA -->
          <div class="mt-6 flex flex-wrap items-center gap-3">
            <a href="https://that.dev/learn/rattle" target="_blank" rel="noopener noreferrer" class="px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-colors flex items-center gap-1.5">
              <span>Rattle Playground & Learn</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
            </a>
            <a href="https://rattle.page" target="_blank" rel="noopener noreferrer" class="px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 shadow-2xs transition-colors flex items-center gap-1.5">
              <span>Read Docs & Syntax</span>
              <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
            </a>
          </div>

          <!-- Dual Launch Callout -->
          <div class="mt-6 p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="flex items-start gap-3">
              <div class="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 font-bold text-sm">
                1&rarr;2
              </div>
              <div class="text-xs sm:text-sm text-slate-700">
                <span class="font-bold text-slate-900">One Publication, Dual Showcase:</span>
                Register on <a href="https://that.dev" target="_blank" class="text-emerald-600 font-semibold underline">that.dev</a>, submit your project, and choose <code class="bg-slate-100 font-mono font-bold px-1 rounded text-slate-800">Rattle</code> under Tech Stacks. It immediately streams to both communities.
              </div>
            </div>
            <a href="https://that.dev/dash" target="_blank" rel="noopener noreferrer" class="shrink-0 px-4 py-2.5 rounded-xl font-bold text-xs bg-slate-900 text-white hover:bg-slate-800 transition-colors text-center">
              Submit Project Now
            </a>
          </div>

          <!-- Keywords pill cloud -->
          <div class="mt-6 flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500">
            <span class="text-slate-400 font-sans">Core keywords:</span>
            <a href="https://rattle.page" target="_blank" rel="noopener noreferrer" class="bg-white hover:bg-slate-50 px-2 py-0.5 rounded border border-slate-200 hover:text-emerald-600">#docs</a>
            <a href="https://rattle.page" target="_blank" rel="noopener noreferrer" class="bg-white hover:bg-slate-50 px-2 py-0.5 rounded border border-slate-200 hover:text-emerald-600">#syntax</a>
            <a href="https://that.dev/learn/rattle" target="_blank" rel="noopener noreferrer" class="bg-white hover:bg-slate-50 px-2 py-0.5 rounded border border-slate-200 hover:text-emerald-600">#lang</a>
            <a href="https://that.dev/learn/rattle" target="_blank" rel="noopener noreferrer" class="bg-white hover:bg-slate-50 px-2 py-0.5 rounded border border-slate-200 hover:text-emerald-600">#language</a>
            <span class="bg-white px-2 py-0.5 rounded border border-slate-200">#ai-product</span>
            <span class="bg-white px-2 py-0.5 rounded border border-slate-200">#launch</span>
          </div>
        </div>

      </div>
    </section>

    <!-- Side Projects Section: Styled after that.dev -->
    <section id="projects" class="py-12 md:py-16 max-w-6xl mx-auto px-4 sm:px-6">
      
      <!-- Section Header matching that.dev -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-6 border-b border-slate-200/90">
        <div>
          <div class="flex items-center gap-2.5">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-100"></span>
            <h2 class="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Products Built with Rattle AI
            </h2>
          </div>
          <p class="text-sm text-slate-500 mt-1">
            Real software shipped by builders using the Rattle language, syntax and tools. Live feed from that.dev registry.
          </p>
        </div>

        <a href="https://that.dev/dash" target="_blank" rel="noopener noreferrer" class="self-start md:self-auto text-xs font-semibold px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition-colors flex items-center gap-1.5">
          <span>Get your project listed — free</span>
          <span>&rarr;</span>
        </a>
      </div>

      <!-- Feed Container -->
      <ul class="flex flex-col gap-3">
        ${projectListHtml}
      </ul>

      <!-- How it works 3-Step Banner -->
      <div class="mt-16 bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden shadow-lg">
        <div class="relative z-10 max-w-3xl">
          <span class="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">How Dual-Publishing Works</span>
          <h3 class="text-2xl sm:text-3xl font-extrabold mt-2 tracking-tight">Three steps to double your product's organic reach</h3>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div class="bg-slate-800/80 border border-slate-700/80 p-5 rounded-2xl">
              <div class="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-sm flex items-center justify-center font-mono">01</div>
              <h4 class="font-bold text-base mt-3">Register on that.dev</h4>
              <p class="text-xs text-slate-300 mt-1.5 leading-relaxed">Sign up with your developer credentials and access your builder dashboard.</p>
            </div>

            <div class="bg-slate-800/80 border border-slate-700/80 p-5 rounded-2xl">
              <div class="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-sm flex items-center justify-center font-mono">02</div>
              <h4 class="font-bold text-base mt-3">Tag Stack: Rattle</h4>
              <p class="text-xs text-slate-300 mt-1.5 leading-relaxed">In the "Tech Stacks" input of your project submission, type and select <span class="text-emerald-300 font-mono">Rattle</span>.</p>
            </div>

            <div class="bg-slate-800/80 border border-slate-700/80 p-5 rounded-2xl">
              <div class="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-sm flex items-center justify-center font-mono">03</div>
              <h4 class="font-bold text-base mt-3">Instant Dual-Display</h4>
              <p class="text-xs text-slate-300 mt-1.5 leading-relaxed">Your project is published to that.dev and dynamically syndicated on rattle-ai.com!</p>
            </div>
          </div>

          <div class="mt-8 flex items-center gap-4 flex-wrap">
            <a href="https://that.dev/dash" target="_blank" rel="noopener noreferrer" class="px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors">
              Submit your project on that.dev &rarr;
            </a>
            <span class="text-xs text-slate-400">Zero approval delay &bull; 100% free for indie builders</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Docs & Syntax Section -->
    <section id="docs" class="py-12 md:py-16 bg-white border-t border-slate-200">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <div class="max-w-3xl">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-mono font-semibold mb-4">
            rattle-syntax v1.0
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Designed for AI Language Expressiveness
          </h2>
          <p class="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Rattle simplifies complex prompt state machines, agent orchestrations, and multi-modal pipeline declarations into clean, readable syntax.
          </p>
          <div class="mt-4 flex items-center gap-3 flex-wrap">
            <a href="https://rattle.page" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-emerald-600 hover:text-emerald-700 underline underline-offset-4">
              <span>View full syntax specifications & docs at rattle.page</span>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
            </a>
            <span class="text-slate-300">&bull;</span>
            <a href="https://that.dev/learn/rattle" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-700 hover:text-slate-900 underline underline-offset-4">
              <span>Interactive Rattle Playground & Tutorial</span>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
            </a>
          </div>
        </div>

        <div class="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <!-- Syntax sample card -->
          <div class="rounded-2xl bg-slate-950 text-slate-100 p-5 font-mono text-xs border border-slate-800 shadow-xl overflow-x-auto">
            <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-slate-400">
              <span class="flex items-center gap-2">
                <span class="w-3 h-3 rounded-full bg-rose-500 inline-block"></span>
                <span class="w-3 h-3 rounded-full bg-amber-500 inline-block"></span>
                <span class="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
                <span class="ml-2 font-bold text-slate-300">pipeline.rattle</span>
              </span>
              <a href="https://rattle.page" target="_blank" rel="noopener noreferrer" class="text-[11px] bg-slate-800 hover:bg-slate-700 px-2 py-0.5 rounded text-emerald-400 font-bold transition-colors">RATTLE SYNTAX &rarr;</a>
            </div>
<pre class="leading-relaxed"><span class="text-slate-500">// Define an intelligent Rattle AI agent workflow</span>
<span class="text-purple-400">agent</span> <span class="text-emerald-400">DocArchitect</span> {
  <span class="text-purple-400">model</span>: <span class="text-amber-300">"claude-3-5-sonnet"</span>
  <span class="text-purple-400">role</span>:  <span class="text-amber-300">"Parse syntax grammar and synthesize docs"</span>
  
  <span class="text-purple-400">pipeline</span>(<span class="text-blue-300">input</span>: <span class="text-teal-300">CodeStream</span>) -> <span class="text-teal-300">DocManifest</span> {
    <span class="text-purple-400">guard</span> input.valid_syntax <span class="text-purple-400">else</span> <span class="text-rose-400">raise</span> <span class="text-teal-300">SyntaxError</span>
    
    <span class="text-blue-300">ast</span>  = <span class="text-emerald-400">rattle</span>.<span class="text-blue-300">parse</span>(input)
    <span class="text-blue-300">docs</span> = <span class="text-emerald-400">rattle</span>.<span class="text-blue-300">generate</span>(ast, target: <span class="text-amber-300">"markdown"</span>)
    
    <span class="text-purple-400">yield</span> docs.<span class="text-blue-300">to_manifest</span>()
  }
}</pre>
          </div>

          <!-- Feature cards -->
          <div class="space-y-4">
            <div class="p-5 rounded-2xl border border-slate-200 bg-slate-50/50">
              <h4 class="font-bold text-slate-900 text-sm flex items-center gap-2">
                <span class="text-emerald-600 font-mono text-base">&bull;</span>
                Crisp Syntax & Strong Typing
              </h4>
              <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                Clean grammar explicitly engineered to be both human-readable and effortlessly emitted by LLMs without hallucinatory tokens.
              </p>
            </div>

            <div class="p-5 rounded-2xl border border-slate-200 bg-slate-50/50">
              <h4 class="font-bold text-slate-900 text-sm flex items-center gap-2">
                <span class="text-emerald-600 font-mono text-base">&bull;</span>
                Cloudflare Workers & Edge Ready
              </h4>
              <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                Zero cold starts, edge SSR, and direct integration with distributed runtime environments for high concurrency and sub-50ms TTFB.
              </p>
            </div>

            <div class="p-5 rounded-2xl border border-slate-200 bg-slate-50/50">
              <h4 class="font-bold text-slate-900 text-sm flex items-center gap-2">
                <span class="text-emerald-600 font-mono text-base">&bull;</span>
                Ecosystem Syndication
              </h4>
              <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                Native partnership with that.dev: your open source or commercial Rattle products get discovered by thousands of developers instantly.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  </main>

  <!-- Footer -->
  <footer class="bg-slate-950 text-slate-400 py-12 border-t border-slate-800 text-xs">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
      <div>
        <div class="flex items-center gap-2 text-white font-extrabold text-base">
          <div class="w-6 h-6 rounded-lg bg-emerald-600 flex items-center justify-center text-xs">⚡</div>
          Rattle AI
        </div>
        <p class="text-slate-500 mt-1">The official home & launchpad for Rattle language products.</p>
      </div>

      <div class="flex items-center gap-6 font-medium">
        <a href="https://that.dev" target="_blank" rel="noopener noreferrer" class="hover:text-emerald-400 transition-colors">that.dev</a>
        <a href="https://that.dev/dash" target="_blank" rel="noopener noreferrer" class="hover:text-emerald-400 transition-colors">Submit Project</a>
        <a href="https://that.dev/learn/rattle" target="_blank" rel="noopener noreferrer" class="hover:text-emerald-400 transition-colors">Rattle Playground</a>
        <a href="https://rattle.page" target="_blank" rel="noopener noreferrer" class="hover:text-emerald-400 transition-colors">Syntax & Docs (rattle.page)</a>
        <a href="https://rattle-ai.com" class="text-emerald-400">rattle-ai.com</a>
      </div>

      <div class="text-slate-500">
        &copy; ${new Date().getFullYear()} Rattle AI. Powered by Cloudflare Workers.
      </div>
    </div>
  </footer>

</body>
</html>`;
}
