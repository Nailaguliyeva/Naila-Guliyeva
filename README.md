# Naila's Little World — Interactive Digital Journal

An interactive digital scrapbook and personal website created by **Naila Guliyeva** for **SITE 1101: Principles of Information Systems** at **ADA University**.

- **Live Website:** [https://nailaguliyeva.github.io/Naila-Guliyeva/](https://nailaguliyeva.github.io/Naila-Guliyeva/)
- **Source Repository:** [https://github.com/Nailaguliyeva/Naila-Guliyeva](https://github.com/Nailaguliyeva/Naila-Guliyeva)
- **GitHub Profile:** [https://github.com/Nailaguliyeva](https://github.com/Nailaguliyeva)

---

## Project Overview

*Naila's Little World* is designed as a tactile pink digital journal rather than a traditional scrollable portfolio. Built around the motto *"Every page resembles my life chapters, dear user, discover my inner world and thoughts alongside"*, the site combines personal writing, university coursework, reading notes, music, and interactive storytelling inside a book-like interface.

As a first-year IT student at ADA University, I brought the visual concept, personal stories, book reflections, project contributions, and scrapbook elements, and collaborated with AI tools to implement the frontend architecture and 3D interactions.

---

## Key Features

### 1. Cinematic Introduction (`CinematicIntro.tsx`)
- **Four-Scene Opening Sequence:** Automatically progresses through *Stars*, *Morning*, *Real*, and *Welcome* (with manual hairline scene navigation and a **Skip Intro** button).
- **Atmospheric Canvas & Motion:** Combines GSAP layer transitions, mouse-driven parallax, twilight stars/constellations, morning sunbeam motes, rose-gold embers, and a letter-by-letter typewriter greeting.
- **Controls:** Includes a top bar for toggling procedural ocean ambience/sound effects, switching languages (`EN · AZ`), or skipping directly into the journal.

### 2. Journal Shell, Navigation & Bilingual Support (`JournalShell.tsx`)
- **Book-Style Interface:** Hardcover diary framing with brass corner accents, center spine crease, chapter-specific color atmosphere, page-turning animations, desktop sparkle cursor trail, and keyboard navigation (`←` / `→`).
- **Chapter Discovery Tracker:** Tracks explored chapters (`6` numbered chapters) in `localStorage`.
- **Ribbon Bookmark & Quick Menu (`FloatingRibbonNav.tsx`):** Clickable top satin bookmark and floating bottom-right ribbon drawer for jumping to any chapter, toggling sound, replaying the intro, or switching languages.
- **Story Window (`StoryWindow.tsx`):** Decorative arched wooden window above the diary whose sky and weather change to match the current chapter (*Sunny Morning*, *Gentle Afternoon*, *Bright Daydream*, *Rainy Afternoon*, *Starry Night*, and *Golden Sunrise*).
- **English / Azerbaijani Localization (`LanguageContext.tsx`, `azData.ts`):** Full bilingual support (`EN · AZ`) across the intro, navigation, chapters, timeline, 3D bookshelf, ocean quotes, and closing cover.
- **Chapter Transitions & Closing Cover (`CinematicTransitionStage.tsx`, `JournalClosingCover.tsx`):** Custom canvas and CSS transitions between chapters (respecting `prefers-reduced-motion`), plus a closed diary cover view at the end of Chapter 06.

### 3. Journal Chapters

- **Chapter 00 — Table of Contents (`TableOfContentsPage.tsx`):** Frontispiece dedication, pressed rose photography, ADA University · Baku stamp, and chapter index with visited indicators.
- **Chapter 01 — Home (`HomePage.tsx`):** Switchable two-photo Polaroid portrait with click-to-zoom lightbox (`ScrapbookLightbox.tsx`), handwritten SVG signature, interactive hanging Edison bulb with pull chain, welcome quotation, and expandable folded welcome envelope.
- **Chapter 02 — About Me (`AboutPage.tsx`):** Four scrapbook spreads (*Who am I?* with `656.6 / 700` State Exam stamp, *My personality*, *What I value*, and *My dreams* with airmail postcard lightbox) alongside an interactive 10-step **Past, Present & Future** timeline.
- **Chapter 03 — My University Projects (`ProjectsPage.tsx`):** Case-file tabs for three collaborative ADA University team projects (**Logic Gates**, **Hour of AI**, and **Robotics**) featuring embedded `youtube-nocookie.com` videos, external YouTube links, zoomable project photos, personal team contributions, and a *My Learning Journey* note-pinning strip.
- **Chapter 04 — Hobbies and Interests (`HobbiesPage.tsx`):**
  - **A. Beyond the Classroom (`YouTubeCornerSection.tsx`):** Five curated English YouTube video clippings with inline embedded playback.
  - **B. Analytical Mind:** Interactive five-piece puzzle (*Logic*, *Problem-solving*, *Critical thinking*, *Curiosity*, *Creativity*).
  - **C. The 3D Bookshelf (`Bookshelf3D.tsx`):** Interactive Three.js two-shelf wooden bookcase holding 7 books (*Enkaz Altındakiler*, *No. 26*, *Daire 7*, *Ötenazi Okulu*, *Dönüşüm*, *Ölüler Konuşamaz*, *Veronika Ölmek İstiyor*) with real cover textures, hover/click inspection, star ratings, synopses, and personal reflections (`BookReflectionsSlip.tsx`).
  - **D. Music Playlist & Trackable Lyrics:** Seven-track vintage pink turntable deck (`DA TI`, `Faouzia`, `David Guetta`, `Balmorhea`, `Adamlar`) connected to YouTube IFrame controls, progress tracking, and synced/plain lyrics fetched from `lrclib.net` with click-to-seek support (`lyricsSync.ts`).
- **Chapter 05 — Play a Game: *The Ocean Remembers* (`OceanGamePage.tsx`, `OceanScene3D.tsx`, `KeepsakeBottleShelf.tsx`):** Twelve-color enameled wheel animated with GSAP that summons a tinted glass bottle onto a Three.js moonlit shore. Uncorking a bottle reveals one of 31 literary/inspirational quotations, 5 personal thoughts (`src/data/bottleQuotes.js`), or an invitation note. Collected messages can be saved locally in the browser (`localStorage`) and revisited on the **Keepsake Curio Shelf**.
- **Chapter 06 — Send Me a Secret Message (`SecretMessagePage.tsx`):** Wax-sealed pink envelope that opens a lined message form connected to Formspree for static form delivery on GitHub Pages.

---

## Technologies Used

- **Core Framework & Language:** React 19 (`19.0.1`), TypeScript, Vite (`8.3.0`)
- **Styling & Typography:** Tailwind CSS v4 (`@tailwindcss/vite`), Google Fonts (*Cormorant Garamond*, *Plus Jakarta Sans*, *Caveat*, *JetBrains Mono*)
- **3D Rendering & Animation:** Three.js (`three`, `@types/three`), GSAP (`gsap`), HTML5 `<canvas>`, CSS keyframe animations
- **Audio & UI Icons:** Browser Web Audio API (`src/audio/journalAudio.ts` procedural sound synthesis), Lucide React (`lucide-react`)
- **External Static Services / Embeds:**
  - YouTube IFrame API / `youtube-nocookie.com` embeds (university project videos, YouTube Corner, music deck)
  - [LRCLIB](https://lrclib.net/) API (`src/utils/lyricsSync.ts`) for synced and plain song lyrics
  - [Formspree](https://formspree.io/) (`SECRET_MESSAGE_CONFIG.formspreeEndpoint`) for static contact form submission
- **Local Server & CI/CD:** Express (`server.ts` with `tsx` for local development), GitHub Actions, GitHub Pages

---

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Actions build & GitHub Pages deployment
├── public/
│   └── assets/                     # Static images served from ./assets/
│       ├── aistudio/               # Stickers, portraits, and book cover photos
│       ├── trimmed/                # Cropped portrait and project photos
│       └── youtube/                # Cached YouTube Corner thumbnails
├── src/
│   ├── assets/
│   │   └── images/                 # Scene artwork copied into dist/src/assets/ on build
│   ├── audio/
│   │   └── journalAudio.ts         # Procedural Web Audio API sound effects & ocean ambience
│   ├── components/
│   │   └── journal/
│   │       ├── pages/              # Chapter views (TOC, Home, About, Projects, Hobbies, Ocean, Secret)
│   │       ├── transitions/        # Chapter-to-chapter cinematic transition engine
│   │       ├── AuthorNoteSticker.tsx
│   │       ├── BookReflectionsSlip.tsx
│   │       ├── Bookshelf3D.tsx
│   │       ├── CinematicIntro.tsx
│   │       ├── FloatingRibbonNav.tsx
│   │       ├── JournalClosingCover.tsx
│   │       ├── JournalLoadingCurtain.tsx
│   │       ├── JournalShell.tsx
│   │       ├── KeepsakeBottleShelf.tsx
│   │       ├── OceanScene3D.tsx
│   │       ├── RevealOnScroll.tsx
│   │       ├── RoamingSignatureButterfly.tsx
│   │       ├── ScrapbookLightbox.tsx
│   │       ├── SignatureButterfly.tsx
│   │       ├── SparkleCursorTrail.tsx
│   │       ├── StoryWindow.tsx
│   │       └── YouTubeCornerSection.tsx
│   ├── data/
│   │   ├── bottleQuotes.js         # Ocean bottle quotation pool and personal thoughts
│   │   └── journalData.ts          # Chapters, profile, timeline, projects, books, playlist, Formspree URL
│   ├── i18n/
│   │   ├── LanguageContext.tsx     # EN / AZ language state provider
│   │   └── azData.ts               # Azerbaijani translations
│   ├── utils/
│   │   └── lyricsSync.ts           # LRC parser & LRCLIB lyrics lookup utility
│   ├── App.tsx                     # Root component coordinating loading curtain, intro, and journal
│   ├── index.css                   # Tailwind CSS v4 entry, theme variables, and paper/motion styles
│   └── main.tsx                    # React DOM entry point
├── .nojekyll                       # Disables Jekyll processing on GitHub Pages
├── index.html                      # HTML entry point & Google Fonts links
├── package.json                    # Scripts and dependencies
├── server.ts                       # Express + Vite middleware server (default port 3000)
├── tsconfig.json                   # TypeScript configuration
└── vite.config.ts                  # Vite config (base: './' and static src/assets copy hook)
```

---

## Installation & Local Development

### Prerequisites
- **Node.js** (v20 recommended, matching the CI workflow)
- **npm**

### Setup & Available Scripts

1. Clone the repository and move into the project folder:
   ```bash
   git clone https://github.com/Nailaguliyeva/Naila-Guliyeva.git
   cd Naila-Guliyeva
   ```

2. Install dependencies:
   ```bash
   npm install
   ```
   *(If npm reports peer dependency conflicts in your environment, run `npm install --legacy-peer-deps`.)*

3. Start the local development server (`tsx server.ts`, running Express with Vite middleware on `http://localhost:3000`):
   ```bash
   npm run dev
   ```

4. Additional scripts defined in `package.json`:
   - **Type-check the project (`tsc --noEmit`):**
     ```bash
     npm run lint
     ```
   - **Build the static production bundle into `dist/`:**
     ```bash
     npm run build
     ```
   - **Preview the static build locally with Vite:**
     ```bash
     npm run preview
     ```
   - **Serve the built `dist/` folder via Express (`NODE_ENV=production`):**
     ```bash
     npm run start
     ```

---

## Deployment on GitHub Pages

The site is deployed automatically as a static bundle via **GitHub Actions** (`.github/workflows/deploy.yml`):

1. Pushing to the `main` branch triggers the **Deploy to GitHub Pages** workflow on `ubuntu-latest` with Node.js 20.
2. The workflow installs packages (`npm install --legacy-peer-deps`) and runs `npm run build`, outputting static files to `./dist`.
3. `vite.config.ts` sets `base: './'` so asset URLs resolve cleanly under the `/Naila-Guliyeva/` GitHub Pages subpath, copies `src/assets/` into `dist/src/assets/`, and includes `.nojekyll` so static paths are served as-is.
4. `actions/upload-pages-artifact@v3` and `actions/deploy-pages@v4` publish `./dist` directly to GitHub Pages.

