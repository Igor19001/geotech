# Geotech Paweł Wilk-Zeybrt — Official Website

A high-performance, multilingual corporate website for a professional surveying company based in Gliwice, Poland.

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Astro 4 |
| Styling | Tailwind CSS 3 |
| CMS | Decap CMS (Git-based, /admin) |
| i18n | Custom Astro i18n (PL / EN / DE) |
| Map | Leaflet.js + OpenStreetMap (CARTO dark tiles) |
| Forms | Netlify Forms (spam-protected) |
| Hosting | Netlify |

---

## 📁 Project Structure

```
geotech-site/
├── public/
│   ├── admin/
│   │   ├── index.html          ← Decap CMS UI
│   │   └── config.yml          ← CMS field definitions (all 3 languages)
│   ├── images/                 ← Media managed by CMS
│   └── _redirects              ← Netlify redirect rules
├── src/
│   ├── i18n/
│   │   ├── pl.json             ← Polish strings (default)
│   │   ├── en.json             ← English strings
│   │   ├── de.json             ← German strings
│   │   └── utils.ts            ← getLangFromUrl, useTranslations helpers
│   ├── layouts/
│   │   └── Layout.astro        ← Shared navbar, footer, global CSS
│   └── pages/
│       ├── index.astro         ← Homepage (Polish, default)
│       ├── en/
│       │   └── index.astro     ← Homepage (English) at /en/
│       ├── de/
│       │   └── index.astro     ← Homepage (German) at /de/
│       ├── 404.astro
│       └── robots.txt.ts
├── astro.config.mjs
├── tailwind.config.mjs
├── netlify.toml
└── package.json
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
# → http://localhost:4321

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

---

## 🌍 Multilingual Routing

| URL | Language |
|---|---|
| `/` | 🇵🇱 Polish (default) |
| `/en/` | 🇬🇧 English |
| `/de/` | 🇩🇪 German |

All translations live in `src/i18n/*.json`. Edit them directly or via the CMS admin panel.

**Adding a new language:**
1. Create `src/i18n/xx.json` (copy from `pl.json`)
2. Add `'xx'` to the `locales` array in `astro.config.mjs`
3. Create `src/pages/xx/index.astro`
4. Add the language to `public/admin/config.yml`

---

## 🖥 CMS — Decap CMS at `/admin`

The admin panel lets you edit **every text string in all 3 languages** without touching code.

### Setup Steps (one-time, on Netlify)

1. **Enable Netlify Identity**
   - Netlify Dashboard → Site settings → Identity → Enable
   - Registration: set to **Invite only**

2. **Enable Git Gateway**
   - Identity → Services → Git Gateway → Enable

3. **Invite yourself**
   - Identity → Invite users → enter your email

4. **Access CMS**
   - Go to `https://your-site.netlify.app/admin`
   - Accept the email invite and set a password
   - Log in and start editing

### Local CMS Testing

```bash
# Terminal 1 — run Astro dev server
npm run dev

# Terminal 2 — run CMS proxy (no Git commits needed locally)
npx netlify-cms-proxy-server
```

Then visit `http://localhost:4321/admin`.

---

## 📬 Contact Form (Netlify Forms)

Forms are pre-configured with `data-netlify="true"`. Three separate forms:
- `contact` — Polish version
- `contact-en` — English version  
- `contact-de` — German version

Submissions appear in: **Netlify Dashboard → Forms**

**Email notifications:** Netlify Dashboard → Forms → Settings → Email notifications

---

## 🗺 Map Configuration

The interactive map uses Leaflet.js with CARTO dark tiles (no API key required).

**Current coordinates:** `50.2945° N, 18.6714° E` — Wybrzeże Wojska Polskiego 6, Gliwice

To update the location, edit the coordinates in each `index.astro` page inside the `<script is:inline>` block:
```js
const lat = 50.2945;
const lng = 18.6714;
```

---

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| `--geo-darker` | `#060910` | Page background |
| `--geo-dark` | `#0a0e14` | Section background |
| `--geo-panel` | `#111827` | Card background |
| `--geo-border` | `#1f2937` | Borders |
| `--geo-accent` | `#f59e0b` | Amber — primary actions, highlights |
| `--geo-accent2` | `#10b981` | Emerald — secondary accents |
| `--geo-text` | `#e5e7eb` | Body text |
| `--geo-muted` | `#6b7280` | Secondary text |

**Fonts:**
- Display: `Barlow Condensed` — headings, stats, logo
- Body: `IBM Plex Sans` — paragraphs, UI
- Mono: `JetBrains Mono` — tags, coordinates, labels

---

## 🌐 Netlify Deployment

### Method 1 — Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

### Method 2 — GitHub + Auto Deploy

1. Push repo to GitHub
2. Netlify Dashboard → New site from Git → select repo
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy!

### Environment Variables (if needed)
No env vars required for basic operation. Leaflet and OpenStreetMap are free with no API keys.

---

## 📋 Checklist Before Going Live

- [ ] Update business phone number in Layout.astro footer
- [ ] Update business email in Layout.astro footer  
- [ ] Verify GPS coordinates match the actual office location
- [ ] Enable Netlify Identity + Git Gateway
- [ ] Test contact form submission
- [ ] Set up email notifications for form submissions
- [ ] Add real photos to `/public/images/` and reference via CMS
- [ ] Update `robots.txt` domain from placeholder to real domain
- [ ] Test all 3 language versions
- [ ] Test mobile responsiveness
- [ ] Run Lighthouse audit

---

## 📞 Business Info

**Geotech Paweł Wilk-Zeybrt**  
Wybrzeże Wojska Polskiego 6 lok. 7  
44-100 Gliwice, Polska  

Services: UAV Aerial Surveying · Land Surveying · GIS · Engineering Geodesy
