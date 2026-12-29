# Rattle Docs

> Community-driven documentation for the **Rattle** programming language: syntax, contracts and
> proofs, standard library API reference, and practical recipes.
> Live at **[rattle-ai.com/docs](https://rattle-ai.com/docs/)**.

This directory is the documentation site source. It is an [Astro](https://astro.build) +
[Starlight](https://starlight.astro.build) project that builds to static assets, which the
`rattle-ai` Cloudflare Worker serves under `/docs/*` on **rattle-ai.com**. The older
`rattle.page` site now only 301-redirects to these pages.

---

## 🧭 Where this fits

| Repository | Role |
| :--- | :--- |
| [`gazeldx/rattle-ai-com`](https://github.com/gazeldx/rattle-ai-com) (private) | The rattle-ai.com Worker. This `docs-site/` folder is a directory inside it, tracked as ordinary files of that repo. |
| [`rattle-language/docs`](https://github.com/rattle-language/docs) (public) | The docs files mirrored at the repository **root**, so the "Edit page" links work. It is a nested git repo inside `docs-site/` (see [Syncing](#-syncing-to-rattle-languagedocs)). |
| [`anthropics/rattle`](https://github.com/anthropics/rattle) | Official compiler and upstream docs — the source of truth for every claim on this site. |

Rattle is in a research preview: it is not maintained, does not accept contributions, and has not
been security audited. There is no hosted sandbox or playground.

---

## 🛠️ Project Structure

```text
docs-site/
├── public/                 # Static assets & favicons (favicon.svg)
├── src/
│   ├── assets/             # Bundled images & graphics
│   ├── content/docs/       # Markdown/MDX documentation pages
│   │   ├── guides/         # Quickstart, proofs, dialects, FAQ, example tour
│   │   ├── syntax/         # Language specifications & syntax rules
│   │   └── reference/      # Standard library API docs (std::*, core::*)
│   ├── overrides/          # Starlight component overrides (EditLink, SocialIcons)
│   ├── styles/             # Custom brand theme & typography
│   └── content.config.ts   # Content collection schema
├── astro.config.mjs        # Astro + Starlight config, sidebar, sitemap, base '/docs'
└── package.json            # Dependencies & build scripts
```

`.upstream/` (git-ignored, never deployed) can hold a local checkout of the official compiler
repository and its docs, used as the reference when editing pages. See
[Reference Material](#-reference-material-official-upstream).

---

## 🚀 Local Development

### Prerequisites

- Node.js `v18.0.0` or higher
- npm or pnpm

### Getting Started

```bash
# from the rattle-ai.com project root
cd docs-site

npm install
npm run dev        # http://localhost:4321/docs/
npm run build      # outputs to ../dist/docs (served by the Worker under /docs/)
npm run preview
```

The site uses `base: '/docs'` and `trailingSlash: 'always'`, so locally every page lives under
`/docs/…/` and the canonical URL always ends with a slash.

---

## ✍️ Writing pages

- Page files live in `src/content/docs/`; the filename maps to the URL under `/docs/`.
- Front matter is required: `title`, `description` (also used for meta description), and
  optionally `head` meta tags for keywords.
- Sidebar entries are declared in `astro.config.mjs`; adding a page requires adding a sidebar
  item there too.
- Code blocks use `rattle` (aliased to the Rust highlighter) and `antt` (plain text) as the
  `shikiConfig` language aliases.
- Every technical claim should be checked against the upstream sources before publishing (see
  below).

---

## 🔁 Syncing to rattle-language/docs

`docs-site/` is a git repo of its own, pointing at
`https://github.com/rattle-language/docs.git`. The docs files sit at the **root** of that repo
(`src/content/docs/…`), which is what makes the "Edit page" links resolve.

After editing docs in the parent project:

```bash
# 1. commit in the parent repo (rattle-ai.com)
cd ~/clacky_workspace/rattle-ai.com
git add docs-site && git commit -m "docs: …"

# 2. push the same files to rattle-language/docs
cd ~/clacky_workspace/rattle-ai.com/docs-site
git add -A && git commit -m "docs: …" && git push origin main
```

Notes:

- `.astro/`, `dist/` and `node_modules/` are git-ignored in both places; never stage them.
- Before pushing, sanity-check with `git diff --stat origin/main` that only expected files changed.
- The parent repo tracks the folder as plain files (not a submodule), so its `git status` shows
  the same edits — the two copies must be kept in sync manually.

---

## 📚 Reference Material (official upstream)

Every page is checked against [`anthropics/rattle`](https://github.com/anthropics/rattle). Because
the repository is huge (58k+ tree entries, mostly the vendored Rust standard library), the
reference checkout is kept as a **sparse, blobless clone** that is git-ignored and never deployed:

| Path | Size | What it is |
| :--- | :--- | :--- |
| `.upstream/rattle-repo/` | ~25 MB (13 MB `.git`) | Sparse clone of `anthropics/rattle` at `main` (`3237c1496bb7566637d2bacf51c67d8c984d4e56`, "Initial release", 2026-12-17) |
| `.upstream/docs/` | ~300 KB | Plain-text copies of the upstream Markdown docs, pulled out of the sparse tree for quick grepping |

### Structure of `.upstream/rattle-repo/`

```text
.upstream/rattle-repo/
└── rattle/                        # the repository's only top-level directory
    ├── docs/                      # human docs: GUIDE.md, REFERENCE.md, BY_HAND.md,
    │                              #   MACROS.md, THREAT_MODEL.md (+ _DETAILS)
    ├── library/
    │   ├── core/src/              # core: Option, Result, Future, task, macros
    │   ├── alloc/src/             # alloc: Vec, String, Box
    │   ├── std/src/               # std: io, fs, net, thread, sync, task …
    │   └── third_party/rust/      # vendored Rust std/core sources, e.g.
    │       ├── std/src/           #   io/, fs/, net/ (TcpListener, TcpStream, UdpSocket)
    │       └── core/src/          #   option/, result/, task, macros.rt (ready!)
    ├── tests/
    │   ├── programs/              # 65 full examples (cat, hello, counter, mutex, reopen, text, …)
    │   ├── first_programs/        # 17 small teaching programs (grades, maze, todo, …)
    │   ├── dialect/               # the Rust-dialect test suite + README
    │   └── outside/               # build-outside example (.bazelrc)
    └── third_party/rust/std/src/net  # pulled in for the net lookup types
```

### What is in `.upstream/docs/`

`rattle_docs_GUIDE.md`, `rattle_docs_REFERENCE.md`, `rattle_docs_BY_HAND.md`,
`rattle_docs_MACROS.md`, `rattle_docs_THREAT_MODEL.md`, `rattle_library_core_README.md`,
`rattle_library_std_README.md`, `rattle_tests_dialect_README.md`,
`rattle_tests_programs_README.md`, plus the repo `README.md` and `AGENTS.md`.

### How to refresh or extend the checkout

The clone is blobless (`--filter=blob:none --sparse`), so files outside the sparse set are
fetched on demand. Network access in this environment goes through the Clash Verge proxy on
port 7897:

```bash
export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897

cd .upstream/rattle-repo
git fetch --depth 1 origin main
git sparse-checkout add rattle/library/alloc/src rattle/tests/dialect
# read arbitrary upstream files without touching the working tree:
git show HEAD:rattle/docs/REFERENCE.md | less
```

If the directory was ever deleted, recreate it with:

```bash
git clone --depth 1 --filter=blob:none --sparse \
  https://github.com/anthropics/rattle .upstream/rattle-repo
cd .upstream/rattle-repo
git sparse-checkout set \
  rattle/library/core/src rattle/library/std/src rattle/library/alloc/src \
  rattle/tests/programs rattle/tests/first_programs rattle/tests/dialect \
  rattle/docs rattle/tests/outside rattle/third_party/rust/std/src/net \
  rattle/library/third_party/rust/std/src rattle/library/third_party/rust/core/src
```

Note: several files under `library/std/src` and `library/core/src` are symlinks into
`third_party/`; if a file looks missing, add the matching `third_party` directory to the
sparse set as well.

---

## 🤝 Contributing

Pull requests against [`rattle-language/docs`](https://github.com/rattle-language/docs) are
welcome — code recipes, clarifications, typo fixes, translations:

1. Fork `rattle-language/docs` (or open an issue first for larger changes).
2. Edit the page under `src/content/docs/`.
3. Verify with `npm run build`.
4. Submit a Pull Request.

Changes merged there are copied back into this `docs-site/` folder and deployed with the
rattle-ai.com Worker.

---

## 📄 License

[MIT](./LICENSE) © 2026 Rattle Developers & Contributors.
