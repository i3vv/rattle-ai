const DUMMY_PROJECTS = [
  {
    slug: "rattle-prompt-studio",
    title: "Rattle Prompt Studio",
    tagline: "Visual prompt engineering, grammar validator & pipeline debugger for Rattle AI models.",
    url: "#rattle-prompt-studio",
    github_url: "https://github.com",
    category: "dev_tool",
    category_label: "Dev Tool",
    pricing_model: "free",
    pricing_label: "Free",
    badge_text: "Trending #1",
    featured: true,
    upvotes_count: 88,
    published_at: "2026-12-20T10:00:00Z",
    icon_url: "",
    stack: ["Rattle AI", "Syntax", "Prompt Engineering", "LLM Runtime"],
    maker: {
      handle: "jian",
      name: "Zhang Jian",
      role: "Rattle AI Builder",
      bio: "Crafting modern Rattle language tools and AI twin runtimes.",
      avatar_url: "",
      url: "#jian"
    }
  },
  {
    slug: "syntax-agent",
    title: "Rattle Syntax Agent",
    tagline: "Autonomous Rattle AI syntax parser, static analysis & real-time documentation generator.",
    url: "#syntax-agent",
    github_url: "https://github.com",
    category: "ai",
    category_label: "AI Language",
    pricing_model: "freemium",
    pricing_label: "Freemium",
    badge_text: "Featured",
    featured: true,
    upvotes_count: 64,
    published_at: "2026-12-18T14:30:00Z",
    icon_url: "",
    stack: ["Rattle AI", "Compiler", "Language Docs", "Syntax"],
    maker: {
      handle: "alex-compiler",
      name: "Alex Rivera",
      role: "Rattle Language Engineer",
      bio: "Building next-gen Rattle language parsers and domain-specific AI runtimes.",
      avatar_url: "",
      url: "#alex-compiler"
    }
  },
  {
    slug: "rattle-flow",
    title: "RattleFlow Orchestrator",
    tagline: "High-throughput async DAG execution runtime for multi-agent Rattle AI pipelines on Cloudflare Workers.",
    url: "#rattle-flow",
    github_url: "https://github.com",
    category: "framework",
    category_label: "Framework",
    pricing_model: "open_source",
    pricing_label: "Open Source",
    badge_text: "Popular",
    featured: false,
    upvotes_count: 51,
    published_at: "2026-12-15T09:00:00Z",
    icon_url: "",
    stack: ["Rattle AI", "Agents", "Cloudflare Workers", "Workflow"],
    maker: {
      handle: "elena-core",
      name: "Elena Rostova",
      role: "Distributed AI Systems",
      bio: "Engineering edge-first architectures and reactive Rattle AI pipelines.",
      avatar_url: "",
      url: "#elena-core"
    }
  },
  {
    slug: "is-bio",
    title: "is.bio (Rattle AI Twin)",
    tagline: "Autonomous personal AI digital twin runtime powered by Rattle AI prompt syntax and decision chains.",
    url: "https://is.bio",
    github_url: null,
    category: "saas",
    category_label: "SaaS",
    pricing_model: "paid",
    pricing_label: "Paid",
    badge_text: "Live Demo",
    featured: true,
    upvotes_count: 42,
    published_at: "2026-12-17T08:19:25Z",
    icon_url: "",
    stack: ["Rattle AI", "Digital Twin", "Full-stack", "Edge AI"],
    maker: {
      handle: "jian",
      name: "Zhang Jian",
      role: "Full-stack & AI Systems",
      bio: "Architecting autonomous avatars with Rattle AI grammar.",
      avatar_url: "",
      url: "https://is.bio"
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
      return new Response(JSON.stringify(DUMMY_PROJECTS), {
        headers: { "Content-Type": "application/json; charset=utf-8" }
      });
    }

    const html = renderPage(DUMMY_PROJECTS);

    return new Response(html, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=60, s-maxage=300"
      }
    });
  }
};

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
    : `<div class="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 font-bold text-xs flex items-center justify-center shrink-0">${escapeHtml((project.maker?.name || 'R').slice(0, 1))}</div>`;

  const isExternalUrl = project.url && project.url.startsWith("http");
  const targetAttr = isExternalUrl ? 'target="_blank" rel="noopener noreferrer"' : '';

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
        <a href="${escapeHtml(project.url || '#')}" ${targetAttr} class="w-12 h-12 sm:w-14 sm:h-14 rounded-xl border flex items-center justify-center shrink-0 overflow-hidden shadow-2xs group-hover:scale-105 transition-transform duration-200 bg-indigo-50 text-indigo-600 border-indigo-200/80" title="Visit ${escapeHtml(project.title)}">
          ${iconHtml}
        </a>

        <!-- Middle 3-line info block -->
        <div class="min-w-0 flex-1">
          <!-- Line 1: Title + Direct Link Icon + Badge -->
          <div class="flex items-center gap-2 flex-wrap">
            <h3 class="text-base sm:text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors truncate">
              <a href="${escapeHtml(project.url || '#')}" ${targetAttr} class="hover:underline flex items-center gap-1.5">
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
        <div class="flex items-center gap-2.5 p-2 rounded-xl bg-slate-50/80 border border-slate-200/70 max-w-[220px] sm:max-w-[260px]">
          ${makerAvatar}
          <div class="min-w-0 text-left leading-tight">
            <div class="flex items-center gap-1">
              <span class="text-xs font-bold text-slate-800 truncate">${escapeHtml(project.maker?.name || 'Builder')}</span>
              <span class="text-[10px] font-mono text-slate-400 truncate">@${escapeHtml(project.maker?.handle || 'builder')}</span>
            </div>
            <div class="text-[10px] text-slate-500 font-medium truncate mt-0.5">${escapeHtml(project.maker?.role || 'Rattle Builder')}</div>
            <div class="text-[10px] text-slate-400 truncate mt-0.5">${escapeHtml(project.maker?.bio || 'Building with Rattle AI')}</div>
          </div>
        </div>

        <!-- Upvote Action Pill -->
        <button type="button" class="flex flex-col items-center justify-center w-12 sm:w-14 py-2 sm:py-2.5 rounded-xl border border-slate-200/90 bg-white hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700 text-slate-700 transition-all shadow-2xs group/vote shrink-0" title="Rattle AI Upvotes">
          <svg class="w-3.5 h-3.5 text-slate-400 group-hover/vote:text-emerald-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 15l7-7 7 7"/>
          </svg>
          <span class="font-bold text-xs sm:text-sm font-mono mt-0.5 text-slate-800 group-hover/vote:text-emerald-700">
            ${escapeHtml(project.upvotes_count || 0)}
          </span>
        </button>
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
  <meta name="description" content="Rattle AI is the dedicated launchpad and showcase for products built with Rattle AI language, prompt syntax, and agent runtime.">
  <meta name="keywords" content="Rattle AI, rattle ai, rattle, docs, syntax, lang, language, ai product, ai launchpad, prompt engineering, agent runtime">
  
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://rattle-ai.com/">
  <meta property="og:title" content="Rattle AI — The AI Product & Syntax Language Launchpad">
  <meta property="og:description" content="Discover AI products powered by Rattle AI. Explore Rattle AI syntax, docs, and production applications.">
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
        <span class="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Rattle AI Ecosystem</span>
        <span>The dedicated launchpad and syntax index for <strong class="text-white">Rattle AI</strong> products and agent pipelines.</span>
      </div>
      <div class="flex items-center gap-3">
        <a href="#docs" class="text-emerald-300 hover:text-white underline font-semibold flex items-center gap-1">
          Rattle AI Docs & Syntax &rarr;
        </a>
        <a href="#submit" class="text-white hover:text-emerald-300 underline font-semibold flex items-center gap-1">
          Launch on Rattle AI &rarr;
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
            <span class="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900">Rattle AI<span class="text-emerald-600 font-black">.com</span></span>
          </div>
        </a>
        <div class="hidden md:flex items-center gap-1 ml-6 text-xs text-slate-500 font-mono bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200/60">
          <a href="#docs" class="hover:text-emerald-600 transition-colors">syntax</a> &bull; 
          <a href="#docs" class="hover:text-emerald-600 transition-colors">language</a> &bull; 
          <a href="#docs" class="hover:text-emerald-600 transition-colors">docs</a> &bull; 
          <span>launchpad</span>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <a href="#projects" class="text-sm font-medium text-slate-600 hover:text-slate-900 hidden sm:inline-block">
          Rattle AI Showcase
        </a>
        <a href="#docs" class="text-sm font-medium text-slate-600 hover:text-slate-900 hidden md:inline-flex items-center gap-1">
          <span>Rattle AI Syntax</span>
          <span class="text-[10px] px-1.5 py-0.2 font-mono font-bold rounded bg-emerald-100 text-emerald-800">Specs</span>
        </a>
        <a href="#docs" class="text-sm font-medium text-slate-600 hover:text-slate-900 hidden sm:inline-flex items-center gap-1">
          <span>Docs</span>
        </a>
        <a href="#submit" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition-colors">
          <span>Launch on Rattle AI</span>
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
          </svg>
        </a>
      </div>
    </div>
  </nav>

  <!-- Hero & Launch Showcase in the First Screen -->
  <main class="flex-1">
    <section class="relative overflow-hidden pt-8 pb-12 border-b border-slate-200/80 bg-gradient-to-b from-white via-slate-50 to-slate-100">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        <!-- Compact Hero Header Focused 100% on Rattle AI -->
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-200/70">
          <div class="max-w-2xl">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold mb-3">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              The Official Rattle AI Product Launchpad
            </div>
            
            <h1 class="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight">
              Launch your <span class="text-emerald-600 underline decoration-emerald-300 decoration-wavy decoration-2">Rattle AI</span> products to the world.
            </h1>

            <p class="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              The premier ecosystem for applications built with <strong class="text-slate-900">Rattle AI</strong>. From prompt syntax compilers to autonomous agent state machines, showcase your next-generation software on <strong class="text-emerald-700">rattle-ai.com</strong>.
            </p>

            <!-- Keywords pill cloud focused on Rattle AI -->
            <div class="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-500">
              <span class="text-slate-400 font-sans font-medium">Keywords:</span>
              <a href="#docs" class="bg-white hover:bg-slate-50 px-2 py-0.5 rounded border border-slate-200 hover:text-emerald-600">#rattle-ai</a>
              <a href="#docs" class="bg-white hover:bg-slate-50 px-2 py-0.5 rounded border border-slate-200 hover:text-emerald-600">#docs</a>
              <a href="#docs" class="bg-white hover:bg-slate-50 px-2 py-0.5 rounded border border-slate-200 hover:text-emerald-600">#syntax</a>
              <a href="#docs" class="bg-white hover:bg-slate-50 px-2 py-0.5 rounded border border-slate-200 hover:text-emerald-600">#language</a>
              <span class="bg-white px-2 py-0.5 rounded border border-slate-200">#ai-product</span>
              <span class="bg-white px-2 py-0.5 rounded border border-slate-200">#launchpad</span>
            </div>
          </div>

          <!-- Rattle AI Launchpad Callout & CTAs -->
          <div class="w-full lg:w-96 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between shrink-0">
            <div class="flex items-start gap-3">
              <div class="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 font-bold text-xs">
                ⚡
              </div>
              <div class="text-xs text-slate-700">
                <span class="font-bold text-slate-900 block text-sm mb-0.5">Built with Rattle AI?</span>
                Get your project indexed directly on the official <code class="bg-slate-100 font-mono font-bold px-1 rounded text-emerald-700 text-[11px]">Rattle AI</code> showcase.
              </div>
            </div>
            
            <div class="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
              <a href="#submit" class="flex-1 text-center py-2 px-3 rounded-xl font-bold text-xs bg-emerald-600 hover:bg-emerald-500 text-white shadow-xs transition-colors">
                Submit Project
              </a>
              <a href="#docs" class="py-2 px-3 rounded-xl font-bold text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors">
                Syntax Specs
              </a>
              <a href="#docs" class="py-2 px-3 rounded-xl font-bold text-xs bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 transition-colors">
                Docs
              </a>
            </div>
          </div>
        </div>

        <!-- Above-the-fold Showcase Feed -->
        <div id="projects" class="pt-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 mb-4 border-b border-slate-200/90">
            <div>
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-100"></span>
                <h2 class="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                  Products Built with Rattle AI
                </h2>
                <span class="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold font-mono">Live Launches</span>
              </div>
              <p class="text-xs sm:text-sm text-slate-500 mt-1">
                Real software, developer utilities & intelligent agents engineered with the Rattle AI language stack.
              </p>
            </div>

            <a href="#submit" class="self-start sm:self-auto text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition-colors flex items-center gap-1.5">
              <span>Submit Rattle AI Project</span>
              <span>&rarr;</span>
            </a>
          </div>

          <!-- Feed Container -->
          <ul class="flex flex-col gap-3">
            ${projectListHtml}
          </ul>
        </div>

      </div>
    </section>

    <!-- Why Rattle AI Section -->
    <section class="py-12 bg-slate-900 text-white border-b border-slate-800">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <div class="max-w-3xl">
          <span class="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">Rattle AI Ecosystem</span>
          <h3 class="text-2xl sm:text-3xl font-extrabold mt-1 tracking-tight">Why developers and AI creators build with Rattle AI</h3>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
          <div class="bg-slate-800/80 border border-slate-700/80 p-5 rounded-2xl">
            <div class="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-sm flex items-center justify-center font-mono">01</div>
            <h4 class="font-bold text-base mt-3">Declarative Rattle AI Syntax</h4>
            <p class="text-xs text-slate-300 mt-1.5 leading-relaxed">Engineered specifically for LLMs and agent state-flows, cutting hallucination and simplifying pipeline code.</p>
          </div>

          <div class="bg-slate-800/80 border border-slate-700/80 p-5 rounded-2xl">
            <div class="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-sm flex items-center justify-center font-mono">02</div>
            <h4 class="font-bold text-base mt-3">Sub-millisecond Edge Speed</h4>
            <p class="text-xs text-slate-300 mt-1.5 leading-relaxed">Runs natively on Cloudflare Workers and global edge nodes with instant TTFB and minimal compute footprints.</p>
          </div>

          <div class="bg-slate-800/80 border border-slate-700/80 p-5 rounded-2xl">
            <div class="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-sm flex items-center justify-center font-mono">03</div>
            <h4 class="font-bold text-base mt-3">Instant Product Exposure</h4>
            <p class="text-xs text-slate-300 mt-1.5 leading-relaxed">Every Rattle AI project listed here reaches developers, founders, and potential customers looking for modern AI tools.</p>
          </div>
        </div>

        <div id="submit" class="mt-8 p-6 bg-slate-800/50 rounded-2xl border border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 class="text-lg font-bold text-white">Have you built something with Rattle AI?</h4>
            <p class="text-xs text-slate-300 mt-1">Get featured in the Rattle AI showcase feed with maximum search visibility.</p>
          </div>
          <a href="mailto:launch@rattle-ai.com?subject=Submit%20Rattle%20AI%20Project" class="px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors shrink-0">
            Submit Rattle AI Project &rarr;
          </a>
        </div>
      </div>
    </section>

    <!-- Docs & Syntax Section -->
    <section id="docs" class="py-12 md:py-16 bg-white border-t border-slate-200">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <div class="max-w-3xl">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-mono font-semibold mb-4">
            rattle-ai-syntax v1.0
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Rattle AI: Designed for Expressive Agent Orchestration
          </h2>
          <p class="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Rattle AI simplifies complex prompt state machines, agent orchestrations, and multi-modal pipeline declarations into clean, readable syntax.
          </p>
        </div>

        <div class="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <!-- Syntax sample card -->
          <div class="rounded-2xl bg-slate-950 text-slate-100 p-5 font-mono text-xs border border-slate-800 shadow-xl overflow-x-auto">
            <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-slate-400">
              <span class="flex items-center gap-2">
                <span class="w-3 h-3 rounded-full bg-rose-500 inline-block"></span>
                <span class="w-3 h-3 rounded-full bg-amber-500 inline-block"></span>
                <span class="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
                <span class="ml-2 font-bold text-slate-300">agent_pipeline.rattle</span>
              </span>
              <span class="text-[11px] bg-slate-800 px-2 py-0.5 rounded text-emerald-400 font-bold">RATTLE AI SYNTAX</span>
            </div>
<pre class="leading-relaxed"><span class="text-slate-500">// Define an intelligent Rattle AI agent workflow</span>
<span class="text-purple-400">agent</span> <span class="text-emerald-400">DocArchitect</span> {
  <span class="text-purple-400">model</span>: <span class="text-amber-300">"claude-3-5-sonnet"</span>
  <span class="text-purple-400">role</span>:  <span class="text-amber-300">"Parse Rattle AI syntax grammar and synthesize docs"</span>
  
  <span class="text-purple-400">pipeline</span>(<span class="text-blue-300">input</span>: <span class="text-teal-300">CodeStream</span>) -> <span class="text-teal-300">DocManifest</span> {
    <span class="text-purple-400">guard</span> input.valid_rattle_syntax <span class="text-purple-400">else</span> <span class="text-rose-400">raise</span> <span class="text-teal-300">SyntaxError</span>
    
    <span class="text-blue-300">ast</span>  = <span class="text-emerald-400">rattle_ai</span>.<span class="text-blue-300">parse</span>(input)
    <span class="text-blue-300">docs</span> = <span class="text-emerald-400">rattle_ai</span>.<span class="text-blue-300">generate</span>(ast, target: <span class="text-amber-300">"markdown"</span>)
    
    <span class="text-purple-400">yield</span> docs.<span class="text-blue-300">to_manifest</span>()
  }
}</pre>
          </div>

          <!-- Feature cards -->
          <div class="space-y-4">
            <div class="p-5 rounded-2xl border border-slate-200 bg-slate-50/50">
              <h4 class="font-bold text-slate-900 text-sm flex items-center gap-2">
                <span class="text-emerald-600 font-mono text-base">&bull;</span>
                Rattle AI Grammar & Strong Typing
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
                Rattle AI Launchpad & Discovery
              </h4>
              <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                Dedicated search engine authority and ecosystem home for developers shipping production software on Rattle AI.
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
        <p class="text-slate-500 mt-1">The official home & launchpad for Rattle AI language products.</p>
      </div>

      <div class="flex items-center gap-6 font-medium">
        <a href="#projects" class="hover:text-emerald-400 transition-colors">Showcase</a>
        <a href="#submit" class="hover:text-emerald-400 transition-colors">Submit Project</a>
        <a href="#docs" class="hover:text-emerald-400 transition-colors">Syntax & Docs</a>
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
