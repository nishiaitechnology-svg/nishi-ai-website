# Nishi AI Innovation and Technology — Corporate Website

**"Innovation Beyond the Foundation"**

Static, multi-page corporate website built with semantic HTML5, modern CSS (with CSS variables), and vanilla JavaScript. No frameworks, no build step, and no backend required. All **Enquire**, **Apply**, and **Message us on LinkedIn** buttons open the official LinkedIn company page in a new tab, with WhatsApp and Email as secondary options.

---

## Project Structure

```text
nishi-ai-tech/
├── assets/
│   ├── logo.jpg             # Official Nishi AI Innovation and Technology logo
│   ├── favicon.ico          # Multi-size favicon generated from logo.jpg
│   ├── favicon-16x16.png    # 16x16 PNG favicon
│   ├── favicon-32x32.png    # 32x32 PNG favicon
│   └── apple-touch-icon.png # 180x180 Apple touch icon
├── css/
│   └── styles.css           # Design system (crimson, gold & obsidian palette), layout, responsive rules
├── js/
│   ├── config.js            # Company details, LinkedIn/WhatsApp/Email, Udyam number, SITE_URL
│   ├── data.js              # All services and internship domains
│   └── main.js              # Shared UI, data-driven card renderer, Learn More toggles, scroll reveal
├── index.html               # Home page
├── about.html               # About Us (Intro, Vision, Mission, Goals, Tech Focus, Founder Voshini, Udyam)
├── services.html            # Services We Provide (rendered from js/data.js with Learn More)
├── internship.html          # Student internship program (8 domains rendered from js/data.js)
├── contact.html             # Contact page (LinkedIn main button, WhatsApp, Email)
├── privacy.html             # Privacy Policy (draft)
├── terms.html               # Website Terms & Internship Disclaimer (draft)
├── robots.txt               # Crawler directives
├── sitemap.xml              # Sitemap (update SITE_URL domain before launch)
└── README.md                # Local preview, editing, and deployment guide
```

---

## 1. Previewing Locally (Windows)

Run a simple local HTTP server inside the `nishi-ai-tech` folder:

```powershell
python -m http.server 8080 --directory "C:\Users\thevo\.gemini\antigravity\scratch\nishi-ai-tech"
```

Then open **`http://localhost:8080/index.html`** in your browser.

---

## 2. Editing Services & Internship Domains (`js/data.js`)

All service cards and internship domains are stored in `js/data.js` under:
- `SERVICES`
- `INTERNSHIP_DOMAINS`

To add, edit, or remove an item:
1. Open `js/data.js`.
2. Copy, edit, or delete an object inside the relevant array (`title`, `icon`, `whatWeDo`, `whoItHelps`, `details`, `ctaLabel`).
3. Save the file—`services.html` and `internship.html` update automatically.

---

## 3. Setting Your Live Domain (`SITE_URL`)

Once you have a live URL (e.g., `https://nishiai.netlify.app` or a custom domain):
1. Open `js/config.js` and replace `"https://example.com"` in `SITE_URL` with your live URL.
2. Replace `https://example.com` in `sitemap.xml` and `robots.txt` with your live URL.

---

## 4. Free Deployment

### Option A: Netlify (Drag-and-Drop — Simplest)
1. Sign in at [https://app.netlify.com/](https://app.netlify.com/).
2. Click **Add new site** → **Deploy manually**.
3. Drag and drop the `nishi-ai-tech` folder onto the upload area.
4. Netlify publishes the site immediately and gives you a live HTTPS URL.

### Option B: Cloudflare Pages
1. Push the `nishi-ai-tech` folder to GitHub or GitLab.
2. In Cloudflare Dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. **Framework preset**: `None`, **Build command**: *(blank)*, **Build output directory**: `/`.
4. Click **Save and Deploy**.

### Option C: GitHub Pages
1. Push the folder to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Source**, select **Deploy from a branch**, branch `main`, folder `/ (root)`, and click **Save**.
