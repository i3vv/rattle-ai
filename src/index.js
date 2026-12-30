import { CATEGORIES, DIRECTORY_ITEMS } from './data/directory.js';
import { FEATURED_APPS } from './data/apps.js';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderDirectoryCards(items) {
  return items
    .map(
      (item) => `
        <article
          class="directory-card group bg-white rounded-2xl border border-slate-200/90 p-5 hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-500/5 transition-all flex flex-col justify-between"
          data-category="${escapeHtml(item.category)}"
          data-search="${escapeHtml((item.name + ' ' + item.description + ' ' + item.tags.join(' ')).toLowerCase())}"
        >
          <div>
            <div class="flex items-start justify-between gap-3 mb-3">
              <h3 class="font-bold text-slate-900 text-base leading-snug group-hover:text-emerald-700 transition-colors">
                ${escapeHtml(item.name)}
              </h3>
              <span class="shrink-0 text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                ${escapeHtml(item.badge)}
              </span>
            </div>
            <p class="text-sm text-slate-600 leading-relaxed mb-4">
              ${escapeHtml(item.description)}
            </p>
          </div>
          <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
            <div class="flex flex-wrap gap-1.5">
              ${item.tags
                .slice(0, 3)
                .map(
                  (tag) =>
                    `<span class="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">${escapeHtml(tag)}</span>`
                )
                .join('')}
            </div>
            <a
              href="${escapeHtml(item.url)}"
              ${item.url.startsWith('/') ? '' : 'target="_blank" rel="nofollow noopener noreferrer"'}
              class="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-900"
            >
              Visit <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </article>
      `
    )
    .join('');
}

const APP_ITEMS = FEATURED_APPS.map((app, idx) => ({
  id: `app-${idx + 1}`,
  name: app.name,
  category: 'apps',
  badge: app.kind,
  description: app.description,
  url: app.url,
  tags: [app.stars ? `\u2605 ${app.stars} on GitHub` : "editor's pick"],
}));

const ALL_ITEMS = [...DIRECTORY_ITEMS, ...APP_ITEMS];

function renderHtml() {
  const categoryTabs = CATEGORIES.map(
    (cat, idx) => `
      <button
        type="button"
        data-tab="${escapeHtml(cat.id)}"
        class="tab-btn px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
          idx === 0
            ? 'bg-slate-900 text-white shadow-sm'
            : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900'
        }"
      >
        ${escapeHtml(cat.label)}
      </button>
    `
  ).join('');

  const cardsHtml = renderDirectoryCards(ALL_ITEMS);

  return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Rattle AI — Independent Ecosystem, Tools &amp; Language Directory</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <meta name="description" content="Rattle AI.com is the independent ecosystem hub for Anthropic's Rattle AI language (lang): curated tools, IDE extensions, open-source templates, and the full language docs at rattle-ai.com/docs." />
  <meta name="keywords" content="Rattle AI, Anthropic Rattle, Rattle language, Rattle lang, Rattle AI docs, Rattle AI tools" />
  <link rel="canonical" href="https://rattle-ai.com/" />

  <meta property="og:type" content="website" />
  <meta property="og:title" content="Rattle AI — Independent Ecosystem, Tools &amp; Language Directory" />
  <meta property="og:description" content="The independent hub for Anthropic's Rattle AI language: curated tools, open-source templates, and official docs." />
  <meta property="og:url" content="https://rattle-ai.com/" />
  <meta property="og:site_name" content="Rattle-AI.com" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Rattle AI — Independent Ecosystem &amp; Directory" />
  <meta name="twitter:description" content="Curated directory for Anthropic's Rattle AI language: tools, IDE plugins, templates, and docs." />

  <script src="https://cdn.tailwindcss.com"></script>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Rattle AI",
    "alternateName": "Rattle-AI.com",
    "url": "https://rattle-ai.com/",
    "description": "Independent ecosystem directory and hub for Anthropic's Rattle AI language.",
    "sameAs": [
      "https://github.com/anthropics/rattle"
    ]
  }
  </script>
</head>
<body class="bg-slate-50 text-slate-900 antialiased selection:bg-emerald-200 selection:text-slate-900">

  <!-- Sticky Navigation -->
  <nav class="bg-white/85 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-40">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
      <a href="/" class="flex items-center gap-2.5 shrink-0">
        <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-sm font-black text-lg">
          &#9889;
        </div>
        <span class="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900">
          Rattle-AI<span class="text-emerald-600 font-black">.com</span>
        </span>
      </a>

      <div class="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
        <a href="#directory" class="hover:text-slate-900 transition-colors">Directory</a>
        <a href="#directory" data-open-tab="apps" class="hover:text-slate-900 transition-colors">Apps</a>
        <a href="#what-is-rattle" class="hover:text-slate-900 transition-colors">What is Rattle AI</a>
        <a href="#community" class="hover:text-slate-900 transition-colors">Q&amp;A</a>
      </div>

      <div class="flex items-center gap-2.5">
        <a
          href="/docs/"
          class="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
        >
          Rattle Docs <span aria-hidden="true">&rarr;</span>
        </a>
        <a
          href="https://github.com/rattle-language/rattle-ai/edit/main/data/tools.json"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm transition-colors"
        >
          <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd"/></svg>
          Submit via GitHub
        </a>
      </div>
    </div>
  </nav>

  <!-- Hero Section -->
  <header class="relative overflow-hidden bg-white border-b border-slate-200">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div class="max-w-3xl">
        <h1 class="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 leading-[1.1]">
          Rattle AI <span class="text-emerald-600">Ecosystem &amp; Directory</span>
        </h1>
        <p class="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
          The independent hub for Anthropic&rsquo;s <strong>Rattle AI</strong> language (<code class="font-mono text-sm bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">lang</code>): curated foundations, online playgrounds, community tools, open-source projects, and language docs.
        </p>

        <!-- Search + CTAs -->
        <div class="mt-8 flex flex-col sm:flex-row gap-3">
          <div class="relative flex-1">
            <input
              id="directory-search"
              type="search"
              placeholder="Search Rattle foundation, playground, tools, docs..."
              class="w-full h-11 pl-4 pr-10 rounded-xl border border-slate-300 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
            />
          </div>
          <a
            href="#directory"
            class="h-11 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold inline-flex items-center justify-center transition-colors shrink-0"
          >
            Browse Directory
          </a>
          <a
            href="/docs/"
            class="h-11 px-5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-sm font-semibold inline-flex items-center justify-center gap-1 transition-colors shrink-0"
          >
            Read Language Docs <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </div>
  </header>

  <main>
    <!-- Directory Section -->
    <section id="directory" class="py-12 sm:py-16">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 class="text-2xl font-extrabold text-slate-900 tracking-tight">
              Rattle AI Ecosystem Directory
            </h2>
            <p class="text-sm text-slate-500 mt-1">
              Curated resources, tooling, starters, and classic apps built with the Rattle language.
            </p>
          </div>
          <div class="flex flex-wrap gap-2" id="category-tabs">
            ${categoryTabs}
          </div>
        </div>

        <div id="directory-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          ${cardsHtml}
        </div>

        <div id="empty-state" class="hidden text-center py-12 bg-white rounded-2xl border border-slate-200 mt-4">
          <p class="text-sm font-semibold text-slate-700">No matching Rattle AI resources found.</p>
          <p class="text-xs text-slate-500 mt-1">Try clearing your search or switching category tabs.</p>
        </div>

        <!-- Community Callout: Add your project -->
        <div class="mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-slate-50 to-slate-100 border border-emerald-500/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="max-w-2xl">
            <div class="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 uppercase tracking-wider mb-2">
              <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
              Open Source Ecosystem
            </div>
            <h3 class="text-lg sm:text-xl font-bold text-slate-900">Built a project, tool, or library with Rattle AI?</h3>
            <p class="text-sm text-slate-600 mt-1.5 leading-relaxed">
              We welcome community submissions! Fork our repository, add your entry to <code class="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-slate-200 text-slate-800">data/tools.json</code>, and submit a Pull Request. Once merged, it goes live automatically.
            </p>
          </div>
          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href="https://github.com/rattle-language/rattle-ai/edit/main/data/tools.json"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm shadow-sm transition-all"
            >
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd"/></svg>
              <span>Edit on GitHub</span>
            </a>
            <a
              href="https://github.com/rattle-language/rattle-ai"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold text-sm transition-all"
            >
              <svg class="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
              <span>Star Repo</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- What is Rattle AI Section -->
    <section id="what-is-rattle" class="py-12 sm:py-16 bg-white border-t border-slate-200">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <div class="max-w-2xl mb-10">
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            What is Rattle AI?
          </h2>
          <p class="mt-2 text-sm sm:text-base text-slate-600 whitespace-nowrap">
            What Anthropic&rsquo;s Rattle language is, what people are building with it, and where to go deeper.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="rounded-2xl bg-slate-50 border border-slate-200/80 p-6">
            <div class="text-xs font-mono font-bold text-emerald-700 uppercase tracking-wider mb-2">
              01 &middot; The Language (lang)
            </div>
            <h3 class="font-bold text-slate-900 text-lg mb-2">Declarative AI Orchestration</h3>
            <p class="text-sm text-slate-600 leading-relaxed">
              Rattle is Anthropic&rsquo;s dedicated language for structuring agent workflows, tool calls, and prompt-as-code pipelines in clean, readable files.
            </p>
          </div>

          <div class="rounded-2xl bg-slate-50 border border-slate-200/80 p-6">
            <div class="text-xs font-mono font-bold text-emerald-700 uppercase tracking-wider mb-2">
              02 &middot; Built with Rattle
            </div>
            <h3 class="font-bold text-slate-900 text-lg mb-2">Real Apps &amp; Tools</h3>
            <p class="text-sm text-slate-600 leading-relaxed">
              People ship real things with Rattle: 3D modeling tools, market tickers, video generators, CAD apps, emulators, and even a ray tracer. The directory above curates the classics and points to the wider showcase.
            </p>
          </div>

          <div class="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-6 flex flex-col justify-between">
            <div>
              <div class="text-xs font-mono font-bold text-emerald-800 uppercase tracking-wider mb-2">
                03 &middot; Docs &amp; Syntax
              </div>
              <h3 class="font-bold text-slate-900 text-lg mb-2">Full Language Reference</h3>
              <p class="text-sm text-slate-700 leading-relaxed mb-4">
                Syntax specs, language grammar, quickstart guides, and API references all live under /docs.
              </p>
            </div>
            <a
              href="/docs/"
              class="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:text-emerald-900"
            >
              Go to the Docs <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Phase 2 Q&A Coming Soon -->
    <section id="community" class="py-10 bg-slate-900 text-white">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span class="inline-block text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 mb-2">
            Phase 2 &middot; Coming Soon
          </span>
          <h2 class="text-xl sm:text-2xl font-bold tracking-tight">
            Rattle AI Community Q&amp;A
          </h2>
          <p class="text-sm text-slate-300 mt-1 max-w-xl">
            We are building a lightweight developer Q&amp;A forum for Rattle AI troubleshooting, showcases, and ecosystem discussions.
          </p>
        </div>
        <a
          href="mailto:zjloveztt@gmail.com?subject=Rattle%20AI%20Community%20Early%20Access"
          class="shrink-0 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-colors"
        >
          Request Early Access
        </a>
      </div>
    </section>
  </main>

  <!-- Footer -->
  <footer class="bg-white border-t border-slate-200 py-8">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
      <div class="flex items-center gap-2">
        <span class="font-bold text-slate-800">Rattle-AI.com</span>
        <span>&middot;</span>
        <span>Independent community hub. Not affiliated with Anthropic.</span>
      </div>
      <div class="flex items-center gap-5">
        <a href="/docs/" class="hover:text-slate-900 font-medium">
          Docs
        </a>
        <a href="#directory" class="hover:text-slate-900">Directory</a>
        <a
          href="https://github.com/rattle-language/rattle-ai/edit/main/data/tools.json"
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-slate-900"
        >
          Submit Tool
        </a>
        <a
          href="https://github.com/rattle-language/rattle-ai"
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-slate-900"
        >
          GitHub
        </a>
        <a href="mailto:zjloveztt@gmail.com" class="hover:text-slate-900">Contact</a>
      </div>
    </div>
  </footer>

  <script>
    (function () {
      const tabs = document.querySelectorAll('.tab-btn');
      const cards = document.querySelectorAll('.directory-card');
      const searchInput = document.getElementById('directory-search');
      const emptyState = document.getElementById('empty-state');
      let activeCategory = 'all';

      function filterCards() {
        const query = (searchInput.value || '').trim().toLowerCase();
        let visibleCount = 0;

        cards.forEach((card) => {
          const cat = card.getAttribute('data-category');
          const text = card.getAttribute('data-search') || '';
          const matchesCat = activeCategory === 'all' || cat === activeCategory;
          const matchesQuery = !query || text.includes(query);

          if (matchesCat && matchesQuery) {
            card.classList.remove('hidden');
            visibleCount++;
          } else {
            card.classList.add('hidden');
          }
        });

        if (visibleCount === 0) {
          emptyState.classList.remove('hidden');
        } else {
          emptyState.classList.add('hidden');
        }
      }

      tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          activeCategory = tab.getAttribute('data-tab');
          tabs.forEach((t) => {
            t.className =
              'tab-btn px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900';
          });
          tab.className =
            'tab-btn px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all bg-slate-900 text-white shadow-sm';
          filterCards();
        });
      });

      document.querySelectorAll('[data-open-tab]').forEach((link) => {
        link.addEventListener('click', () => {
          const tab = document.querySelector('[data-tab="' + link.getAttribute('data-open-tab') + '"]');
          if (tab) tab.click();
        });
      });

      searchInput.addEventListener('input', filterCards);
    })();
  </script>
</body>
</html>`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/favicon.svg') {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#10b981"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="16" fill="url(#g)"/>
  <path d="M36 10L16 36h14l-4 18 22-28H34l2-16z" fill="#ffffff"/>
</svg>`;
      return new Response(svg, {
        headers: {
          'content-type': 'image/svg+xml; charset=utf-8',
          'cache-control': 'public, max-age=86400',
        },
      });
    }

    // Docs are static assets under /docs/ and are served before this Worker
    // runs, so a /docs path reaching here has no matching file.
    if (url.pathname === '/docs' || url.pathname.startsWith('/docs/')) {
      const notFound = env?.ASSETS
        ? await env.ASSETS.fetch(new URL('/docs/404.html', url))
        : null;
      return new Response(notFound?.ok ? notFound.body : 'Not Found', {
        status: 404,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      });
    }

    if (url.pathname === '/robots.txt') {
      return new Response(
        'User-agent: *\nAllow: /\nSitemap: https://rattle-ai.com/sitemap.xml\nSitemap: https://rattle-ai.com/docs/sitemap-index.xml\n',
        { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
      );
    }

    if (url.pathname === '/sitemap.xml') {
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://rattle-ai.com/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`;
      return new Response(sitemap, {
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      });
    }

    return new Response(renderHtml(), {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'public, max-age=300',
      },
    });
  },
};
