# rattle-ai.com

The independent ecosystem hub and directory for Anthropic's **Rattle AI** language (`lang`).

Visit the live site: [rattle-ai.com](https://rattle-ai.com)

---

## 🌟 Add Your Project / Tool to the Directory

We actively encourage and welcome community submissions! If you've built an application, starter template, playground, library, or documentation tool with or around Rattle AI, get it featured on [rattle-ai.com](https://rattle-ai.com).

### 🚀 One-Click Submission

1. **[Click here to edit `data/tools.json` directly on GitHub](https://github.com/gazeldx/rattle-ai-com/edit/main/data/tools.json)**.
2. GitHub will automatically fork the repository and open the editor for you.
3. Append your project item to the JSON array (see format below).
4. Fill in the commit message and click **"Propose changes"** -> **"Create pull request"**.
5. Once merged, your project goes live immediately!

*(If you like rattle-ai.com, don't forget to give this repo a ⭐️ Star!)*

---

### 📝 JSON Format Reference

Add an object with the following fields to `data/tools.json`:

```json
{
  "id": "my-tool-name",
  "title": "My Tool Name",
  "tagline": "A concise one-line summary of what your project does (approx 10-20 words).",
  "category": "apps",
  "categoryLabel": "App",
  "author": "YourName or Organization",
  "url": "https://example.com/your-project",
  "githubUrl": "https://github.com/your-username/your-project",
  "badge": "Community",
  "featured": false
}
```

#### Category Options:
- `"foundations"` — Official specifications, documentation, core language foundations.
- `"playgrounds"` — Web sandboxes, interactive code runners, online shells.
- `"tools"` — Parsers, CLI tools, syntax highlighters, integrations.
- `"apps"` — Real-world apps built on Rattle (3D models, utilities, games, generators, etc.).
- `"community"` — Communities, newsletters, forums, curated link collections.

---

## 🛠 Local Development

```bash
# Clone the repository
git clone https://github.com/gazeldx/rattle-ai-com.git
cd rattle-ai-com

# Install dependencies
npm install

# Start local preview server
npm run dev
```

Visit `http://localhost:8787` in your browser.

## 🚀 Deployment

The project runs on Cloudflare Workers:

```bash
npm run deploy
```

---

## License

MIT
