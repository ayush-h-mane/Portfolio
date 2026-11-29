# Ayush H Mane — Immersive 3D Developer Portfolio

> **Software Engineer with AI Specialization**  
> *"Engineering Intelligent Experiences. Building Technology That Matters."*

**Live Portfolio:** https://ayush-h-mane.github.io/Portfolio/  
**GitHub:** https://github.com/ayush-h-mane  
**LinkedIn:** https://linkedin.com/in/ayush-h-mane

---

## Overview

An interactive 3D developer portfolio built with **React 19**, **TypeScript**, **Vite 8**, **Three.js**, **Lenis**, **GSAP (ScrollTrigger)**, and custom **React Bits** UI primitives. Designed as a gallery-grade digital exhibition with a default **Light Mode** (`#F7F7F4` / `#315B78`) and cinematic **Dark Mode** (`#101216` / `#86A9C1`), responsive across `320px`–`1920px`, and accessible with full keyboard navigation, `prefers-reduced-motion` support, and a static fallback when WebGL is unavailable.

---

## Professional Profile

- **Name:** Ayush H Mane
- **Title:** Software Engineer with AI Specialization
- **Focus Areas:** Full-Stack Development, Backend Engineering, Artificial Intelligence & Machine Learning, Generative AI & LLM Integration, Scalable Software Systems
- **Education:** B.E. in Artificial Intelligence and Machine Learning — Acharya Institute of Technology, Bengaluru (Visvesvaraya Technological University · VTU, Class of 2027, CGPA: `7.35`)
- **Experience:** Artificial Intelligence Intern at **Glow Logics Solutions** (three-month internship) & Independent Freelance Software Development
- **Leadership:** Head of **Acharya Kannada Vedike**, Acharya Institute of Technology
- **Location:** Bengaluru, Karnataka, India
- **Contact:** `ayushhmane@gmail.com` · `+91 9535174767`

---

## Key Architecture & Features

### Interactive 3D Universe (`Three.js`)
- Code-split WebGL canvas (`src/components/three/UniverseScene.tsx`) with a metallic faceted core, torus-knot inner sculpture, precision orbital rings, refractive spheres, 10-node Technology Galaxy constellation, exhibition planes, and atmospheric depth field.
- Live synchronized Light/Dark lighting and PBR material transitions.
- Coupled to **Lenis** scroll velocity for subtle momentum-driven camera depth and orbital response.
- Mobile-first LOD (reduced geometry/particles, skips heavy PMREM on mobile, touch swipe rotation) plus automatic static architectural fallback (`?nowebgl=1` or unsupported WebGL).

### Motion & Interaction (`Lenis` + `GSAP` + `React Bits`)
- **Lenis Smooth Scrolling** (`src/utils/smoothScroll.ts`) synced to GSAP's ticker and `ScrollTrigger.update`, keeping native mobile touch scrolling (`syncTouch: false`), ref-counted scroll locking for modals/lightboxes, and automatic disable under `prefers-reduced-motion`.
- **GSAP + ScrollTrigger** choreography: Hero entrance timeline & desktop parallax, scrubbed Career Timeline spine, staggered section reveals, dynamic node/filter transitions, and zero-re-render scroll progress HUD.
- **React Bits Component Suite** (`src/components/reactbits/`):
  - `SplitText` — masked character/word typography reveals with `aria-label` preservation
  - `BlurText` — optical blur-to-sharp tagline animation
  - `DecryptedText` — monospace telemetry cipher decode for section kickers and live chapter indicators
  - `ShinyText` — subtle slate metallic sweep on status highlights
  - `SpotlightCard` — pointer-tracking surface & border illumination
  - `TiltedCard` — GSAP `quickTo` 3D perspective tilt + glare on portrait and AKV gallery frames
  - `Magnet` — GSAP elastic magnetic pull on key CTAs
  - `ClickSpark` — lightweight theme-aware radial click micro-sparks (0% idle CPU)
  - `ScrollVelocity` — velocity-reactive technology ribbon

### Portfolio Sections & Utilities
- **Spatial Navigation & Progress Rail:** Fixed frosted header with live telemetry (`00 / UNIVERSE` → `07 / CONNECT`), mobile drawer, resume download, CLI launcher, and persistent Light/Dark theme toggle.
- **About Me:** Engineering narrative, 5 interactive pillars, and studio portrait.
- **Interactive Technology Galaxy:** 10 verified technology categories synchronized to 3D constellation nodes, with Orbital Explorer and All-10 Matrix views.
- **Featured Engineering Exhibition:** Interactive showcase of 6 projects with Problem / Solution / Contribution tabs, AKV English/ಕನ್ನಡ bilingual preview toggle, category filter, and full-specification modal.
- **Career Timeline, Leadership Gallery & Credentials:** Scrubbed experience timeline, authentic Acharya Kannada Vedike media gallery with lightbox, VTU academic standing (`CGPA 7.35`), Glow Logics AI certification, and expandable archive of 11 verified local course certificates.
- **AI Portfolio Assistant & Interactive CLI:** Built-in knowledge-grounded assistant (`AIChatBot`, with optional Gemini API key support) and keyboard-accessible developer terminal (`InteractiveTerminal`).

---

## Featured Projects

| # | Project | Category | Status | Links |
| :-: | :--- | :--- | :--- | :--- |
| `01` | **AKV Nuditaranga 2026** *(Flagship)* — Bilingual English & Kannada cultural festival management platform (Web & Android) | Full-Stack · Web & Android | `DEPLOYED` | [Live](https://akv.acharyahabba.com) · [GitHub](https://github.com/ayush-h-mane/akv-nuditaranga-2026) |
| `02` | **AI-Powered Multi-Clinic Management System** — Multi-tenant healthcare operations architecture with RBAC & audit trails | Full-Stack · Healthcare Tech | `IN DEVELOPMENT` | — |
| `03` | **Cyber Threat Detection Using Machine Learning** — Network intrusion & anomaly classification pipeline | AI/ML · Cybersecurity | `PROJECT` | [GitHub](https://github.com/ayush-h-mane/Cyber-Threat-Detection-Using-Machine-Learning) |
| `04` | **ML-Enhanced Suspicious URL Detection** — Streamlit web analyzer for malicious & fraudulent URLs | ML · Cybersecurity | `PROJECT` | [GitHub](https://github.com/ayush-h-mane/ML-Enhanced-Suspicious-URL-Detection-for-Cybersecurity) |
| `05` | **SentinelMind AI v2.0** — Multilingual, sarcasm-aware content intelligence framework (DeBERTa, Tesseract OCR, PyMuPDF, FastAPI) | AI · NLP | `PROJECT` | — |
| `06` | **AI-Powered Financial Report Analysis** — Structured LLM financial insight workflow (LangChain + Groq LLM) | Generative AI · FinTech | `PROJECT` | — |

---

## Technical Stack

| Domain | Technologies |
| :--- | :--- |
| **Portfolio Core** | React 19, TypeScript, Vite 8, CSS Custom Properties |
| **3D & Motion** | Three.js, Lenis, GSAP + ScrollTrigger, React Bits |
| **Languages** | Python, JavaScript, TypeScript, SQL, C, C++ |
| **Frontend & Mobile** | React.js, Next.js, HTML5, CSS3, Tailwind CSS, Bootstrap, Ionic, Capacitor |
| **Backend & Databases** | FastAPI, Node.js, Express.js, REST APIs, PostgreSQL, Supabase, MySQL, MongoDB |
| **AI / ML & GenAI** | TensorFlow, PyTorch, Scikit-learn, OpenCV, Pandas, NumPy, LLMs, LangChain, Groq, NLP, Tesseract OCR, PyMuPDF |
| **Cloud & Tools** | Vercel, GitHub Pages, Git, GitHub, VS Code, Postman, Cursor |

---

## Project Structure

```text
Portfolio/
├── index.html                        # SEO metadata, Google Fonts, no-flash theme boot script
├── vite.config.ts                    # Vite 8 config (host: true, allowedHosts: true, base: './')
├── public/
│   ├── akv/                          # Authentic AKV Nuditaranga 2026 visual assets
│   ├── certificates/                 # Verified Coursera & LinkedIn Learning certificates
│   ├── ayush_mane.png                # Profile portrait
│   ├── Ayush_H_Mane_Resume.pdf       # Downloadable resume
│   ├── cyber_cover.png
│   └── deberta_cover.png
└── src/
    ├── App.tsx                       # Root layout, theme state, Lenis/GSAP & 3D Universe sync
    ├── index.css                     # Light/Dark design tokens, responsive grids, React Bits CSS
    ├── data/portfolioData.ts         # Verified profile, 10 skill categories, 6 projects, credentials
    ├── types/portfolio.ts            # TypeScript interfaces
    ├── utils/
    │   ├── smoothScroll.ts           # Lenis + GSAP ScrollTrigger engine & modal scroll locking
    │   └── ragEngine.ts              # Portfolio assistant knowledge engine
    └── components/
        ├── three/                    # UniverseCanvas, UniverseScene (lazy Three.js), UniverseFallback
        ├── reactbits/                # SplitText, BlurText, DecryptedText, ShinyText, SpotlightCard,
        │                             # TiltedCard, Magnet, ClickSpark, ScrollVelocity
        ├── Header.tsx                # Spatial navbar, telemetry code, theme toggle, mobile drawer
        ├── Hero.tsx                  # GSAP entrance, interactive 3D stage & primary CTAs
        ├── AboutSection.tsx          # Editorial bio, 5 engineering pillars, TiltedCard portrait
        ├── SkillsSection.tsx         # 10-category Technology Galaxy + ScrollVelocity ribbon
        ├── Projects.tsx              # Digital Exhibition stage, AKV switcher, catalogue & modal
        ├── Experience.tsx            # GSAP ScrollTrigger scrubbed career timeline
        ├── LeadershipSection.tsx     # Acharya Kannada Vedike profile & lightbox gallery
        ├── EducationAndCertsSection.tsx
        ├── Contact.tsx               # Direct channels & FormSubmit contact form
        ├── AIChatBot.tsx             # Portfolio AI assistant
        └── InteractiveTerminal.tsx   # Developer CLI overlay
```

---

## Local Development

### Prerequisites
- **Node.js** `18+`
- **npm** `9+`

### Commands

```bash
# Install dependencies
npm install

# Start Vite dev server (accessible on localhost & LAN / port-forwarding)
npm run dev

# Type-check with TypeScript
npx tsc -p tsconfig.app.json --noEmit

# Lint with oxlint
npm run lint

# Build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

By default, the dev server runs at `http://localhost:5173/` (with `host: true` enabled in `vite.config.ts` for LAN preview and port forwarding).

---

## License

© 2026 **Ayush H Mane**. All rights reserved.
