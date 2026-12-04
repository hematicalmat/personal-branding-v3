# Personal Branding Website — V3 Rebuild Specification (`REBUILD_SPEC.md`)

**Audit Date:** 2026-12-03  
**Project Root:** `/Users/huzal/Documents/Personal Branding V3`  
**Source of Truth Inspected:** `src/App.jsx`, `src/App.css`, `src/index.css`, `src/main.jsx`, `index.html`, `package.json`, `vite.config.js`, `.oxlintrc.json`, `.gitignore`, `public/`, `src/assets/`, `src/components/`, `dist/`  
**Scope:** Complete read-only technical audit and V3 rebuild blueprint. No source files or assets were modified during this audit.

---

## 1. Current Website Architecture

### 1.1 Tech Stack & Build Pipeline
- **Framework:** React `^19.3.1` + React DOM `^19.3.1` (`StrictMode` enabled in `src/main.jsx`)
- **Bundler:** Vite `^8.4.0` with `@vitejs/plugin-react` `^6.3.0` (`vite.config.js` has default React plugin only)
- **Linter:** `oxlint` `^1.94.0` configured in `.oxlintrc.json` (`plugins: ["react", "oxc"]`, `react/rules-of-hooks: "error"`, `react/only-export-components: ["warn", { allowConstantExport: true }]`). Currently passes (`0 warnings, 0 errors` across 3 files).
- **TypeScript Types (dev-only):** `@types/react` `^19.3.0`, `@types/react-dom` `^19.3.0` (project uses `.jsx` JavaScript files, not `.tsx`)
- **Unused Installed Dependencies:** `three` (`^0.187.0`), `@react-three/fiber` (`^9.8.2`), `@react-three/drei` (`^10.7.9`) are listed in `package.json` `dependencies` but have zero imports anywhere in `src/`.
- **Node Environment Note:** Running `vite` reports `Node.js 20.17.0` while Vite 8 recommends `20.19+` or `22.12+`.

### 1.2 Directory & File Structure
```text
Personal Branding V3/
├── .gitignore
├── .oxlintrc.json
├── README.md                     # Default Vite + React template README
├── index.html                    # Entry HTML (13 lines; title: "personal-branding")
├── index.html.before-*           # 2 backup files
├── package.json
├── package-lock.json
├── vite.config.js
├── public/
│   ├── favicon.svg               # Default Vite purple SVG icon (9,522 B)
│   ├── icons.svg                 # Unused Vite template SVG sprite (5,031 B)
│   ├── audio/
│   │   ├── background.mp3        # Active background music (3,569,670 B)
│   │   └── background-original.m4a # Unused source audio copied into dist/ (5,970,766 B)
│   └── images/
│       ├── .gitkeep
│       ├── hero-1.jpg            # Slide 1 (422,046 B, 1920x2560)
│       └── hero-3.jpg            # Slide 3 (1,549,423 B, 1920x2560)
│                                 # NOTE: hero-2.jpg is referenced in App.jsx but MISSING
├── src/
│   ├── main.jsx                  # React root mount + imports index.css & App.jsx
│   ├── index.css                 # Minimal base reset (20 lines)
│   ├── App.jsx                   # Monolithic single-component app (427 lines)
│   ├── App.jsx.*                 # 25 backup/snapshot files
│   ├── App.css                   # Monolithic stylesheet (998 lines)
│   ├── App.css.*                 # 40 backup/snapshot files
│   ├── components/               # Empty directory (0 files)
│   └── assets/                   # Unused Vite template assets (hero.png, react.svg, vite.svg)
└── dist/                         # Pre-existing build (229 KB JS, 9.8 KB CSS + full public/ copy)
```

### 1.3 Page & Section Map (`src/App.jsx`)
The site is a single-page vertical scroll portfolio with a fixed top navigation bar, persistent `<audio>` element, and 8 `<section>` blocks inside `<main>`:

| Order | Element / Selector | `id` | Section Label | Status / Notes |
|---|---|---|---|---|
| Top | `<nav className="navigation">` | — | — | Fixed header, 6 anchor links (`#experience` is broken) |
| Audio | `<audio ref={audioRef}>` | — | — | Hidden `<audio src="/audio/background.mp3" loop preload="auto" />` |
| 1 | `<section className="hero">` | `#about` | — | Full-viewport hero slideshow, name `<h1>`, subtitle, music button |
| 2 | `<section className="focus-section">` | `#focus` | — | Full-viewport centered single-line statement |
| 3 | `<section className="about-details">` | *(none)* | `01 / ABOUT ME` | 2-column bio + education section (not directly linked; `#about` scrolls to Hero) |
| 4 | `<section className="expertise section">` | `#expertise` | `02 / EXPERTISE` | 2×2 grid of 4 expertise cards |
| *(Gap)* | *(Missing Experience section)* | *(`#experience` missing)* | *(`03` skipped)* | Nav links to `#experience` and CSS has `.experience-*` rules, but JSX omits section `03` |
| 5 | `<section className="portfolio-section">` | `#projects` | `04 / SELECTED PROJECT` | Single featured project card + 3 metrics + GitHub CTA |
| 6 | `<section className="portfolio-section">` | `#skills` | `05 / TECHNICAL SKILLS` | 3-column skills grid |
| 7 | `<section className="portfolio-section">` | `#highlights` | `06 / RECOGNITION` | 2-column achievements/activities + Languages row |
| 8 | `<section className="contact section">` | `#contact` | *(none)* | Heading + stacked social/contact links (no `<footer>` in JSX) |

---

## 2. Complete Content Inventory (Verbatim Source of Truth)

### 2.1 Document Metadata (`index.html`)
- `<html lang="en">`
- `<title>`: `personal-branding`
- Favicon: `/favicon.svg`

### 2.2 Navigation (`nav.navigation > .nav-links`)
1. `About` → `#about`
2. `Expertise` → `#expertise`
3. `Experience` → `#experience` *(currently no matching `id="experience"` target)*
4. `Projects` → `#projects`
5. `Skills` → `#skills`
6. `Contact` → `#contact`

### 2.3 Hero (`#about.hero`)
- **Primary Heading (`<h1>`):** `JaFeTh HuZaL` *(exact mixed-case stylization)*
- **Hero Subtitle (`p.hero-subtitle`):**  
  `Finance · Islamic Finance · Trading Specialist · Financial Markets · Risk Management`
- **Music Toggle Button (`button.music-toggle`):**
  - Playing state: `MUSIC ON ♪` (`aria-label="Turn music off"`)
  - Paused state (initial): `MUSIC OFF ♫` (`aria-label="Turn music on"`)

### 2.4 Focus Statement (`#focus.focus-section`)
- **Statement (`p.focus-statement`):**  
  `Finance · Islamic Finance · Trading Specialist · Financial Markets · Risk Management`

### 2.5 About Me (`.about-details`)
- **Section Label:** `01 / ABOUT ME`
- **Heading (`<h2>`):** `Finance meets` `<br />` `<em>experience.</em>`
- **Paragraph 1:**  
  `Final-year Bachelor of Islamic Finance with Honours student at Universiti Malaysia Sabah, with independent experience in retail and proprietary foreign exchange trading since 2018.`
- **Paragraph 2:**  
  `My interests include financial markets, investment analysis, trading strategy, risk management, capital allocation and Shariah-compliant financial services.`
- **Paragraph 3:**  
  `I aim to combine financial knowledge, practical market experience and data analytics to support informed financial and investment decisions.`
- **Education Block (`p.education`):**
  - **Heading:** `EDUCATION`
  - **Entry 1:**  
    `BACHELOR OF ISLAMIC FINANCE WITH HONOURS`  
    `UNIVERSITI MALAYSIA SABAH · LABUAN INTERNATIONAL CAMPUS`  
    `2023–PRESENT · CGPA 3.26`
  - **Entry 2:**  
    `SIJIL TINGGI PERSEKOLAHAN MALAYSIA (STPM)`  
    `SMK SOOK, SABAH · 2020–2022`

### 2.6 Expertise (`#expertise.expertise.section`)
- **Section Label:** `02 / EXPERTISE`
- **Heading (`<h2>`):** `Areas of <em>focus.</em>`
- **Cards (`.expertise-grid > .expertise-card`):**
  1. `01` — **FX & Financial Markets Trading** — `Foreign exchange and financial market analysis.`
  2. `02` — **Trading Strategy & Risk Management** — `Trading strategies, risk control and capital allocation.`
  3. `03` — **Islamic Finance & Banking** — `Islamic banking and Shariah-compliant financial principles.`
  4. `04` — **Investment & Portfolio Analysis** — `Investment analysis and portfolio management.`

### 2.7 Experience (`#experience` — Missing in Current Source)
- **Status:** Referenced in `<nav>` (`<a href="#experience">Experience</a>`), styled in `src/App.css` (lines 816–867: `.experience-list`, `.experience-item`, `.experience-title-row`, `.experience-type`), and implied by the `02` → `04` numbering gap.
- **Preservation Note:** No Experience text exists anywhere in `src/App.jsx` or backup snapshots. **Do not invent content in V3**—either request the user's Experience entries before implementing `03 / EXPERIENCE`, or intentionally omit the `#experience` nav link / update numbering only with user approval.

### 2.8 Selected Project (`#projects.portfolio-section`)
- **Section Label:** `04 / SELECTED PROJECT`
- **Heading (`<h2>`):** `Selected <em>work.</em>`
- **Kicker (`p.project-kicker`):** `MICROSOFT EXCEL 365 · FINANCIAL ANALYSIS`
- **Project Title (`<h3>`):** `Banking Financial Performance & Budget Analysis`
- **Description Paragraph 1:**  
  `Developed an Excel-based financial analysis workbook simulating an Islamic banking institution. The project covers transaction data management, monthly income and expense analysis, and budget monitoring.`
- **Description Paragraph 2:**  
  `Applied SUMIFS, XLOOKUP, IFERROR and PivotTables to automate calculations, compare budget against actual performance and evaluate financial indicators.`
- **Metrics (`.project-metrics`):**
  - `RM4.574M` — `Annual Income`
  - `RM1.430M` — `Annual Expenses`
  - `RM3.144M` — `Net Profit`
- **Link (`a.project-link`):**  
  Text: `View Project on GitHub ↗`  
  URL: `https://github.com/hematicalmat/banking-financial-analysis-excel` (`target="_blank" rel="noreferrer"`)

### 2.9 Technical Skills (`#skills.portfolio-section`)
- **Section Label:** `05 / TECHNICAL SKILLS`
- **Heading (`<h2>`):** `Tools & <em>capabilities.</em>`
- **Groups (`.skills-grid > .skill-group`):**
  1. **Financial Markets:** `TradingView`, `Financial Chart Analysis`, `Trading Strategy & Risk Management`
  2. **Data & Analytics:** `Microsoft Excel 365`, `Power BI`, `Python & Pandas`, `SQL`, `Tableau`, `SPSS`
  3. **Development:** `Antigravity`, `AI-assisted website development`, `Data handling & basic automation`

### 2.10 Highlights / Recognition (`#highlights.portfolio-section`)
- **Section Label:** `06 / RECOGNITION`
- **Heading (`<h2>`):** `Achievements & <em>involvement.</em>`
- **Group 1 — Achievements & Certifications:**
  - `Dean's List Award · Semester 5 · 2025/2026`
  - `Dean's List Award · Semester 6 · 2025/2026`
  - `Certified Islamic Finance Ethics Professional`
  - `Prop Firm Evaluation Certificate`
  - `Excel Workshop Certificate`
- **Group 2 — Leadership & Activities:**
  - `SUFKAL 2024 · Assistant Head of Committee`
  - `HE23 Gathering Day · Committee Member · 2024`
  - `International Symposium for Indonesia–Malaysia Relations · Participant · 2024`
  - `Financial Literacy Programme with FKAL UMS KA · Participant`
- **Languages (`.language-row`):**
  - Heading: `Languages`
  - `Malay — Fluent` (`<strong>Malay</strong> — Fluent`)
  - `English — Intermediate` (`<strong>English</strong> — Intermediate`)

### 2.11 Contact (`#contact.contact.section`)
- **Heading (`<h2>`):** `Let's <em>connect.</em>`
- **Links (`.social-links`):**
  1. `hematicalmat@gmail.com` → `mailto:hematicalmat@gmail.com`
  2. `LinkedIn ↗` → `https://www.linkedin.com/in/jafeth-huzalhawilla-ekal-7175b9296` (`target="_blank" rel="noreferrer"`)
  3. `GitHub ↗` → `https://github.com/hematicalmat` (`target="_blank" rel="noreferrer"`)

---

## 3. Visual Design Specification

### 3.1 Color Palette & Surfaces
| Role | Value(s) | Applied Where |
|---|---|---|
| Primary Base Background | `#080808` | `:root`, `body` (`App.css` overrides `#000000` in `index.css`), `.hero-background`, `.hero-slide`, `.expertise` |
| Elevated Dark Surface 1 | `#0b0b0b` | `.expertise-card`, `.contact` |
| Elevated Dark Surface 2 | `#0d0d0d` | `.about-details` |
| Elevated Dark Surface 3 | `#101010` | `.hero` fallback, `.focus-section` (note: line 628 redeclares `.focus-section` without overriding background, so `#101010` from line 610 remains) |
| Card Hover / Subtle Tint | `#171717`, `rgba(255, 255, 255, 0.025)` | `.expertise-card:hover`, `.project-feature` |
| Borders / Hairlines | `#333333`, `rgba(255, 255, 255, 0.18)` | `.expertise-grid` 1px grid gap/border, `.experience-item`, `.project-feature`, `.skill-group`, `.highlight-group`, `.language-row` |
| Primary Gold Accent | `#b5a98e` | `em`, `.education`, `.expertise-card span`, `.music-toggle:hover` |
| Muted Gold Section Labels | `#a69c83` | `.section-label`, `.eyebrow` |
| Warm Champagne Accents | `#c9ad78` / `#d5c49d` / `#c5b99d` | `.hero-subtitle` (`#c9ad78`), `.focus-statement` (`#d5c49d`) |
| Hero Name Metallic Gradient | `linear-gradient(105deg, #a98b58 0%, #dfc797 28%, #f0dfb8 50%, #b99b68 76%, #e6d2a9 100%)` | `.hero h1` (`background-clip: text`) |
| Primary Text | `#ffffff` | `:root`, headings, active nav hover |
| Secondary / Muted Text | `#cccccc`, `#aaaaaa`, `#888888` | Nav links (`#ccc`), body text & social links (`#aaa`), expertise descriptions (`#888`), or `opacity: 0.65–0.82` on `#ffffff` |

### 3.2 Typography
- **Font Stacks (System Only — No Web Fonts Loaded):**
  - Body / UI: `Arial, sans-serif` (`:root`), `font-synthesis: none`
  - Display / Editorial Serif: `Georgia, serif` (`.about-details h2`, `.section-heading h2`, `.contact h2`, `.expertise-card h3`, `.hero h1`)
  - *Note:* `.portfolio-heading h2` has **no** `Georgia, serif` or `clamp(...)` rule in `App.css`—it falls back to browser default `h2` (`1.5em` bold Arial), creating visual inconsistency with `.about-details h2`, `.section-heading h2`, and `.contact h2`.
- **Key Type Scales (Effective Cascade Values):**
  - Hero `h1`: `Georgia, serif`, `font-weight: 700 !important`, `clamp(30px, min(7.5vw, (100vw - 48px) / 8.5), 112px)` (mobile `<=700px`: `clamp(27px, min(7.5vw, (100vw - 32px) / 8.5), 50px)`), `line-height: 1.15`, `letter-spacing: 0.025em`, `word-spacing: 0.12em`, `white-space: nowrap`.
  - Hero Subtitle (`.hero-content .hero-subtitle`): `10px` (mobile `<=700px`: `8px`), `line-height: 1.6`, `letter-spacing: 0.035em`.
  - Focus Statement (`.focus-statement`): `min(2vw, calc((100vw - 48px) / 44), 30px)`, `font-weight: 400`, `line-height: 1.3`, `white-space: nowrap`.
  - Section Labels (`.section-label`): `10px`, `letter-spacing: 4px`, `margin-bottom: 28px`.
  - Section Headings (`.about-details h2`, `.section-heading h2`, `.contact h2`): `Georgia, serif`, `clamp(36px, 5vw, 62px)`, `font-weight: 400`, `line-height: 1.1`.
  - Body Copy (`.about-text`): `14px`, `line-height: 2`; Portfolio paragraphs: inherited size (~16px), `line-height: 1.75`, `opacity: 0.82`.
  - Education (`.education`): `10px`, `letter-spacing: 1.5px`.
  - Nav Links: `12px` (mobile `<=700px`: `10px`).

### 3.3 Hover & Motion Identity
- **Global Text Hover Shine (`src/App.css` lines 783–798):**  
  Applies to `:is(h1,h2,h3,h4,h5,h6,p,a,small,strong,em,label,.section-label,.hero-subtitle,.focus-statement,.education)`:
  - Transition: `transform 250ms ease, text-shadow 250ms ease`
  - Hover: `transform: translateY(-3px) scale(1.015) !important;` + warm gold glow `text-shadow: 0 0 2px #ffffff, 0 0 8px rgba(255, 230, 175, 0.95), 0 0 18px rgba(255, 195, 90, 0.8) !important;`
- **Music Button Hover:** `background: #b5a98e; color: #080808; transform: translateY(-2px);`
- **Expertise Card Hover:** `background: #171717;` (`transition: background .3s;`)
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables CSS `animation` and smooth `scroll-behavior` (note: does not disable `transition` on `.hero-slider` or hover transforms, nor pause slideshow JS timer).

---

## 4. Current Image Brightness & Gradient Overlay Values

### 4.1 Gradient Overlays
- **Hero Left-to-Right Scrim (`.hero-background::after`, lines 100–112):**
  ```css
  background: linear-gradient(
    90deg,
    #080808 0%,
    rgba(8, 8, 8, 0.50) 30%,
    #08080833 100%
  );
  ```
  *(Stops: `100%` opaque `#080808` at `0%`, `50%` opacity at `30%`, `20%` opacity (`#33`) at `100%`; `z-index: 1`, `pointer-events: none`.)*
- **Top Navigation Scrim (`.navigation`, line 37):**
  ```css
  background: linear-gradient(#080808aa, transparent);
  ```
  *(Top-to-bottom fade from ~`66.7%` opacity `#080808` to transparent; `z-index: 100`.)*

### 4.2 Effective Slide Brightness Filters (CSS Cascade Audit)
`src/App.css` contains 9 separate brightness declarations across lines 656–658 and 961–998. Resolving specificity and source order yields these **actual rendered values**:

| DOM Slide Index | Image Source | Effective CSS Selector Winner | Specificity | Effective `filter` |
|---|---|---|---|---|
| 1 (`:nth-child(1)`) | `/images/hero-1.jpg` | `.hero-background .hero-slide` (line 988) | `(0, 2, 0)` | `brightness(0.80) !important` |
| 2 (`:nth-child(2)`) | `/images/hero-2.jpg` *(missing)* | `.hero-background .hero-slide:nth-child(2)` (line 992) | `(0, 3, 0)` | `brightness(0.75) !important` |
| 3 (`:nth-child(3)`) | `/images/hero-3.jpg` | `.hero-background .hero-slide:nth-child(3)` (line 996) | `(0, 3, 0)` | `brightness(0.75) !important` |
| 4 (`:nth-child(4)`, clone) | `/images/hero-1.jpg` | `.hero-background .hero-slide` (line 988) | `(0, 2, 0)` | `brightness(0.80) !important` |

*Dead/overridden rules in `src/App.css`:* `brightness(0.88)` (line 657), `brightness(1.15)` (line 962), and `.hero-slide-two` values `1.35` (968), `0.93` (973), `0.80` (978), `0.80` (983) are all overridden by lines 988–998.

---

## 5. Exact Image & Audio Asset Inventory

### 5.1 Active & Referenced Assets (`public/`)
| Path | Type | Size (Bytes) | Dimensions / Audio Specs | Status |
|---|---|---|---|---|
| `/images/hero-1.jpg` | JPEG (RGB) | `422,046` (~412 KB) | `1920 × 2560` (portrait, 3:4) | Active (Slide 1 & loop clone) |
| `/images/hero-2.jpg` | — | — | — | **MISSING FILE** (referenced in `App.jsx:30`, triggers broken image slot) |
| `/images/hero-3.jpg` | JPEG (RGB) | `1,549,423` (~1.48 MB) | `1920 × 2560` (portrait, 3:4) | Active (Slide 3; unoptimized file size) |
| `/audio/background.mp3` | MP3 (Stereo) | `3,569,670` (~3.40 MB) | 44.1 kHz, ~154 kbps, 185.47s (3m 05s) | Active (`<audio>` source) |
| `/audio/background-original.m4a` | AAC M4A (Stereo) | `5,970,766` (~5.69 MB) | 44.1 kHz, ~256 kbps, 185.41s | **Unused** (copied to `dist/audio/` on build) |
| `/favicon.svg` | SVG | `9,522` (~9.3 KB) | `48 × 46` viewBox | Default Vite purple logo (unbranded) |
| `/icons.svg` | SVG Sprite | `5,031` (~4.9 KB) | — | **Unused** Vite template sprite |
| `/images/.gitkeep` | Placeholder | `0` | — | Empty placeholder |

### 5.2 Unused Assets (`src/assets/`) & OS Artifacts
- `src/assets/hero.png` (`13,057` B, `343 × 361` PNG) — Unused Vite starter graphic
- `src/assets/react.svg` (`4,126` B) — Unused Vite starter graphic
- `src/assets/vite.svg` (`8,709` B) — Unused Vite starter graphic
- `.DS_Store` files in project root, `public/`, `public/images/`, `public/audio/`, `src/`, and `dist/` (copied into production `dist/`).

---

## 6. Functional Requirements

### 6.1 Hero Slideshow
- **Slide Order:** `hero-1.jpg` → `hero-2.jpg` → `hero-3.jpg` → seamless wrap back to `hero-1.jpg` via a 4th cloned slide (`[...heroImages, heroImages[0]]`).
- **Dwell Timings:** Slide 1 (`slideIndex === 0`) holds for `4000 ms`; Slides 2 & 3 (`slideIndex === 1, 2`) hold for `3000 ms`.
- **Slide Transition:** Horizontal CSS translation `translateX(-${slideIndex * 100}%)` over `900ms cubic-bezier(.65, 0, .35, 1)`.
- **Infinite Loop Reset:** On `transitionend` (`propertyName === 'transform'`) when `slideIndex === heroImages.length`, transition is temporarily disabled (`.no-transition`), `slideIndex` resets to `0`, and transition is re-enabled after double `requestAnimationFrame`.
- **Orientation Handling:** On image load, `naturalWidth > naturalHeight` sets `objectFit: 'cover'`, otherwise `objectFit: 'contain'` (currently both existing `1920×2560` portrait images render with `objectFit: 'contain'`).

### 6.2 Background Music & `MUSIC ON / OFF` Toggle
- **Audio Element:** `<audio ref={audioRef} src="/audio/background.mp3" loop preload="auto" />`.
- **Manual Toggle (`toggleMusic`):** Clicking `.music-toggle` plays when paused (`setMusicPlaying(true)`) or pauses when playing (`setMusicPlaying(false)`).
- **First-Interaction Auto-Start:** `window` listeners (`pointerdown`, `touchstart`, `click`, `keydown`, `wheel`, `scroll` with `{ passive: true }`) attempt `audio.play()` at `audio.volume = 0.35`, ignoring clicks on `.music-toggle`.
- **Label & Accessibility:** Reflects playback state (`MUSIC ON ♪` / `MUSIC OFF ♫`, dynamic `aria-label`).

### 6.3 Navigation & External Links
- Smooth-scrolling (`html { scroll-behavior: smooth }`) fixed header linking to sections.
- External links (`Project GitHub`, `LinkedIn`, `GitHub`) open in new tab (`target="_blank" rel="noreferrer"`).
- Email link uses `mailto:hematicalmat@gmail.com`.

---

## 7. Responsive Design Requirements

### 7.1 Current Breakpoints Audited
- **`<= 900px`:** Only `.hero h2` margin-top (`48px`) — unused in current JSX.
- **`<= 720px`:** `.portfolio-section` (`width: 88%; padding: 64px 0`), `.skills-grid` & `.highlights-grid` collapse to `1fr` (`gap: 28px`), `.project-feature` (`padding: 20px`), `.project-metrics` collapses to `1fr` (`gap: 18px`).
- **`<= 700px`:** `.navigation` (`padding: 22px 5%`), `.nav-links` (`gap: 13px`, `font-size: 10px`), `.hero` (`padding: 130px 7% 90px`—partially overridden by `.hero { padding-left: 2%; padding-right: 2%; }` at lines 489–492 because it appears *after* `@media (max-width: 700px)`!), `.about-details` collapses to `1fr` (`gap: 40px`), `.expertise-grid` collapses to `1fr`, `.hero-content` (`transform: translateY(-70px)`, `top: -25px !important`), `h1` (`clamp(27px, min(7.5vw, (100vw - 32px) / 8.5), 50px)`, `letter-spacing: 0`), `.hero-subtitle` (`8px`).
- **`<= 600px`:** 3 empty `@media` blocks (dead CSS).

### 7.2 V3 Target Responsive Matrix
- **Desktop (`>= 1024px`):** Centered single-row nav (`gap: 32px`), full-viewport hero with `clamp` display type up to `112px`, 2-column About & Expertise grids, 3-column Skills & Project Metrics grids, 2-column Highlights grid.
- **Tablet (`721px – 1023px`):** Balanced section padding, 2-column grids remain intact where legible, hero name scales smoothly within viewport width without horizontal overflow.
- **Mobile (`320px – 720px`):**
  - Navigation must fit cleanly down to `320px` without wrapping awkwardly or clipping.
  - `.focus-statement` must remain readable on mobile (currently shrinks to ~`6.2px` at `320px` due to `white-space: nowrap` + `/ 44` formula; V3 should allow balanced wrapping or readable responsive sizing on small screens).
  - `.hero-content` vertical offset must clear the fixed `.navigation` bar across short mobile/landscape viewports.
  - Single-column stacking for About, Expertise, Project Metrics, Skills, and Highlights.

---

## 8. Identified Code Problems & Technical Debt

### 8.1 Critical Functional & Broken Assets
1. **Missing `hero-2.jpg`:** `src/App.jsx` loads `/images/hero-2.jpg`, which does not exist in `public/images/`. Slide 2 renders an empty black box for `3000 ms` with a failed network request (`404` / Vite fallback).
2. **Broken `#experience` Navigation Link & Section Numbering Gap:** `<a href="#experience">` scrolls nowhere because no element has `id="experience"`, and section labels jump from `02 / EXPERTISE` to `04 / SELECTED PROJECT`.
3. **Unstyled `.music-toggle` Base State:** `src/App.css` defines `.music-toggle:hover` and spacing/font-size, but has **zero base styling** for `background`, `color`, `border`, `border-radius`, or `cursor: pointer`, causing it to render with browser-default grey button chrome.
4. **Audio Volume & Lifecycle Bugs:**
   - `toggleMusic()` never sets `audio.volume = 0.35`, so clicking the button before any other event plays audio at `100%` volume.
   - `window` auto-start listeners (`pointerdown`, `touchstart`, `click`, `keydown`, `wheel`, `scroll`) are never removed once playback begins, and `wheel`/`scroll` do not satisfy browser autoplay user-gesture policies.
   - If the user pauses music manually and hadn't triggered `started` beforehand (e.g., clicked `.music-toggle` on, then off), subsequent page clicks/scrolls could unexpectedly re-trigger `startMusic`.

### 8.2 CSS Duplication, Specificity Wars & Visual Bugs
5. **Massive CSS Bloat & Dead Code (~50%+ of 998 lines):**
   - Multiple overridden/duplicate declarations: `.focus-statement` / `.focus-section` defined 4 times (lines 572–651); `.hero` padding declared 4 times; `.hero h1` `font-weight` overridden 3 times (`700` → `500 !important` → `600` → `700 !important`); `.music-toggle:hover` declared twice; slide brightness declared 9 times.
   - Unused selectors for removed elements: `.logo`, `.eyebrow`, `.hero h1 span`, `.hero h2`, `.hero-description`, `.hero-button`, `.hero-location`, `.projects`, `footer`, `.contact>a`, `.hero-top-info` (62 lines of unused styles), `@keyframes reveal`, `@keyframes atmosphere`, `.experience-*` (unused until Experience section exists), 3 empty `@media (max-width: 600px)` blocks, and 1 empty `@media (max-width: 700px)` block.
6. **Heavy `!important` Overuse & Double Vertical Shift:** `.hero-content` has both `transform: translateY(-85px)` and `top: -35px !important` (`-120px` total offset).
7. **Gradient Text + `text-shadow` Conflict on `h1`:** Global hover rule applies `text-shadow` to `h1` while `h1` has `-webkit-text-fill-color: transparent`, rendering a muddy shadow behind transparent clipped text.
8. **Inline Style Override in JSX:** `#contact .social-links` uses inline `style={{ display: "flex", flexDirection: "column", ... }}` conflicting with `.social-links` in `App.css`.
9. **Inconsistent Heading Typography:** `.portfolio-heading h2` lacks the `Georgia, serif` `clamp(36px, 5vw, 62px)` styling shared by `About`, `Expertise`, and `Contact`.
10. **Mobile `.hero` Padding Order Bug:** `.hero { padding-left: 2%; padding-right: 2%; }` at line 489 overrides the `@media (max-width: 700px)` rule at line 330 (`padding: 130px 7% 90px`).
11. **Illegible Mobile `.focus-statement`:** Forced `white-space: nowrap` drops font size to ~`6px` at `320px` viewport width.

### 8.3 JavaScript, Performance & Hygiene Issues
12. **Excessive Backup Files & `.DS_Store` Pollution:** 67 `.backup*` / `.before-*` files in root and `src/`, plus `.DS_Store` files inside `public/` that get copied directly into `dist/`.
13. **Oversized & Unused Media Assets:**
    - `public/audio/background-original.m4a` (`5.97 MB`) sits in `public/audio/` and is copied into `dist/` despite never being referenced.
    - `public/images/hero-3.jpg` (`1.55 MB`) and `hero-1.jpg` (`422 KB`) are high-res portrait JPEGs (`1920×2560`) with no WebP/AVIF alternatives, no `decoding="async"`, and no responsive sizing.
    - `<audio preload="auto">` eagerly downloads a `3.57 MB` MP3 on initial page load before any user interaction.
14. **Unused Heavy Dependencies:** `three`, `@react-three/fiber`, and `@react-three/drei` in `package.json` add hundreds of MBs to `node_modules` for zero usage.
15. **Unmemoized Constants & Global Hover Performance:** `heroImages` is recreated on every render inside `App()`; the global `:is(h1,h2,...,p,a,...)` hover selector attaches GPU transition properties (`will-change`/paint triggers on `text-shadow`) to every text node on the page.
16. **Missing SEO / Brand Polish:** `<title>personal-branding</title>`, no meta description or Open Graph tags, and default Vite `favicon.svg` + `icons.svg` left in `public/`.

---

## 9. Recommended Clean V3 Architecture

### 9.1 Dependency & Hygiene Cleanup
- Remove unused packages: `three`, `@react-three/fiber`, `@react-three/drei`.
- Remove unused Vite template files (`public/icons.svg`, `src/assets/hero.png`, `src/assets/react.svg`, `src/assets/vite.svg`, and unreferenced `public/audio/background-original.m4a` moved out of `public/`).
- Archive or delete the 67 `.backup*` / `.before-*` files and strip `.DS_Store` files from `public/` (use git commits instead of file backups).
- Update `index.html` `<title>` (e.g., `JaFeTh HuZaL — Finance & Trading Specialist`), add meta description, and replace default Vite `favicon.svg` with a clean monogram/brand favicon.

### 9.2 Modular Source Structure
Replace monolithic `src/App.jsx` (427 lines) and `src/App.css` (998 lines) with clean, single-responsibility modules:

```text
src/
├── main.jsx
├── styles/
│   ├── tokens.css          # CSS custom properties (palette, spacing, fonts, radii, z-index)
│   ├── base.css            # Reset, typography, reduced-motion, shared section headings
│   └── sections.css        # Clean component/section layout styles (zero !important hacks)
├── data/
│   └── portfolio.js        # Structured data: navLinks, heroSlides, expertise, projects, skills, highlights, languages, contact
├── hooks/
│   ├── useHeroSlideshow.js # Clean timer + transitionend loop + pause on reduced-motion / hidden tab
│   └── useBackgroundMusic.js # Audio ref, consistent 0.35 volume, clean once-only gesture unlock, toggle state
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── FocusStatement.jsx
│   ├── AboutSection.jsx
│   ├── ExpertiseSection.jsx
│   ├── ProjectsSection.jsx
│   ├── SkillsSection.jsx
│   ├── HighlightsSection.jsx
│   └── ContactSection.jsx
└── App.jsx                 # Thin composition shell (~40 lines)
```

### 9.3 Performance & UX Optimizations for V3
- **Image Optimization:**
  - Resolve `hero-2.jpg` (either supply the missing image or update `heroSlides` array to the verified images).
  - Convert `hero-1.jpg` / `hero-3.jpg` to optimized WebP (plus JPEG fallback via `<picture>` or Vite assets) sized appropriately (e.g., `1200px` wide at quality 80–82), cutting payload from `~2.0 MB` down to `~250–400 KB`.
  - Use `fetchPriority="high"` and `loading="eager"` on Slide 1, `loading="lazy"` / `decoding="async"` on subsequent slides.
- **Audio Optimization:**
  - Change `<audio preload="metadata">` (or `"none"`) so the `3.57 MB` MP3 does not block initial bandwidth; initialize `audio.volume = 0.35` consistently in both auto-start and manual toggle, and detach window listeners immediately after first user interaction or manual toggle.
- **CSS Architecture:**
  - Single-pass specificity without `!important`, consistent `.portfolio-heading h2` serif styling, clean dark/gold `.music-toggle` pill styling matching `.hero-button` aesthetic, and safe `filter: brightness(...)` variables per slide.
  - Fix `.hero h1` hover so it doesn't apply `text-shadow` over `color: transparent` gradient text (use `filter: drop-shadow(...)` or subtle brightness shift if glow is desired).
  - Make `.focus-statement` readable on mobile (`320px+`) by allowing clean multi-segment wrapping at narrow widths (`<= 700px`) while preserving single-line framing on desktop.

---

## 10. Final Preservation Checklist

Before shipping V3, verify every item below against this specification:

- [ ] **Brand Identity Preserved:** Name (`JaFeTh HuZaL`), dark obsidian aesthetic (`#080808`–`#101010`), warm metallic gold/champagne palette (`#a69c83`, `#b5a98e`, `#c9ad78`, `#d5c49d`, `h1` gold gradient), and `Georgia` serif + `Arial` sans-serif pairing intact.
- [ ] **All Existing Copy Intact:** Zero invented bio lines, credentials, project metrics (`RM4.574M`, `RM1.430M`, `RM3.144M`), skills, achievements, leadership activities, or languages.
- [ ] **All Existing Sections Present:** Hero (`#about`), Focus (`#focus`), About Me (`01 / ABOUT ME`), Expertise (`02 / EXPERTISE`), Selected Project (`04 / SELECTED PROJECT`), Technical Skills (`05 / TECHNICAL SKILLS`), Recognition (`06 / RECOGNITION`), Contact (`#contact`).
- [ ] **Gaps Explicitly Resolved With User:**
  - [ ] Confirm status of missing `/images/hero-2.jpg` (supply file or remove slide 2).
  - [ ] Confirm `#experience` (`03 / EXPERIENCE`): supply Experience content or remove dead nav link & renumber `03`/`04`/`05`.
- [ ] **Hero Slideshow Preserved:** Smooth horizontal sliding (`900ms cubic-bezier(.65, 0, .35, 1)`), seamless loop wrap, `4000ms` slide 1 / `3000ms` subsequent slides, portrait/landscape `object-fit` handling, and effective brightness/gradient scrim contrast (`0.80` / `0.75` + `90deg` left-to-right dark gradient).
- [ ] **Background Music Preserved:** `MUSIC ON ♪` / `MUSIC OFF ♫` button functional, volume consistently `0.35`, first-interaction unlock cleanly detached once started, looping `/audio/background.mp3`.
- [ ] **All Links Verified:** Email (`mailto:hematicalmat@gmail.com`), LinkedIn, GitHub profile, and Excel Banking Project GitHub repo all accurate and opening properly.
- [ ] **Responsive & Accessibility Verified:** Clean layout across desktop (`1440px`), tablet (`768px`), and mobile (`320px–390px`); legible mobile focus statement; proper `aria-label`s; `prefers-reduced-motion` respected.
- [ ] **Clean Build Verified:** `oxlint` passes with 0 errors/warnings and `vite build` produces clean `dist/` without `.DS_Store`, unused `.m4a`, or unused 3D dependencies.
