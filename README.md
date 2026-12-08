# Naila's Little World — An Interactive Digital Journal

An immersive, maximalist pink digital scrapbook journal created by **Naila Guliyeva** for **Principles of Information Systems** at **ADA University**.

## What Is Included

1. **Cinematic Introduction (4 Scenes):**
   - **Scene 1:** First-person photorealistic nighttime beach under a detailed Milky Way, full moon, moonlight reflecting over ocean waves, twinkling star/constellation overlay, and floating thought *"Wow, that's cool!"*.
   - **Scene 2:** Smooth golden sunrise crossfade into a sunlit bedroom with sheer curtains and the thought *"Oh, it must have been a dream... Wait, can it be real?"*.
   - **Scene 3:** Smooth camera zoom into the glowing word **REAL** fading to black.
   - **Scene 4:** Letter-by-letter typewriter welcome message opening into the physical diary (plus **Sound Mute/Unmute** & **Skip Intro**).
2. **Physical Pink Scrapbook Journal:** Leather hardcover with stitched rose-gold seam and brass corners, clickable satin **ribbon bookmark**, realistic 3D page-turning animations, desktop **sparkle cursor trail**, torn paper edges, patterned washi tape, peelable author note stickers, Polaroid lightbox, and keyboard (`←` / `→`) navigation.
3. **Chapter 01 — Home:** Taped Polaroid portrait (clickable lightbox), handwritten SVG signature, interactive **hanging vintage Edison bulb** with brass pull chain lighting up the spread, torn-vellum welcome quote, and interactive folded welcome envelope.
4. **Chapter 02 — About Me:** Four distinct scrapbook spreads (*Who am I?* with `656.6/700` ink stamp & AI buddies sketch, *My personality* dual mood collage, *What I value* taped index slips, *My dreams* globe & airmail postcard flat-lay) plus an interactive 4-milestone **Personal Timeline**.
5. **Chapter 03 — My University Projects:** Interactive manila case-file folders for **Logic Gates**, **Hour of AI**, and **Robotics** with embedded YouTube videos, direct YouTube links, editable contribution/reflection slips, and **My Learning Journey**.
6. **Chapter 04 — Hobbies and Interests:**
   - **Beyond the Classroom:** Rose-gold laptop English YouTube video shelf
   - **Analytical Mind:** Interactive puzzle pieces (*"I'd rather figure it out than memorize it."*)
   - **Genuine Three.js 3D Bookshelf:** Two-shelf walnut/rosewood bookcase with molded crown, brass trim, and multi-part 3D curved-spine books (7 real titles by Beyza Alkoç, Maral Atmaca, Franz Kafka, Dilara Keskin, Paulo Coelho) with hover pull-forward, click-to-rotate cover inspection, and clearly marked cover photo slots
   - **Vintage Pink Vinyl Turntable:** 7-track playlist (`DA TI`, `Faouzia`, `David Guetta`, `Balmorhea`, `Adamlar`) with manual play/pause, prev/next, progress bar, and animated visualizer
7. **Chapter 05 — Play a Game (The Mysterious Ocean):** 12-color glossy dimensional wheel (`Pink`, `Baby blue`, `Purple`, `Yellow`, `Emerald`, `Orange`, `Red`, `Turquoise`, `Lavender`, `Peach`, `Mint`, `Gold`) with reactive clapper pointer, particle burst, animated coastal ocean shore, tinted glass bottle, and *"Another message?"* replay.
8. **Chapter 06 — Send Me a Secret Message:** Wax-sealed pink envelope opening a lined letter wired to Formspree for real delivery on GitHub Pages.

---

## Editing Your Content (`src/data/journalData.ts`)

Everything you need to customize lives in **`src/data/journalData.ts`**:

- **Your Photos:** Place images in `public/assets/` and update `PROFILE.portraitPrimary` (e.g. `'./assets/my-photo.jpg'`).
- **Real Book Covers:** Place cover photographs in `public/assets/books/` (for example `public/assets/books/no-26.jpg`) and paste the path into `coverImage` on each book inside `BOOK_COLLECTION`.
- **Music Audio / Embeds:** Paste your authorized `.mp3` path into `audioSrc` or an official Spotify/YouTube embed URL into `embedUrl` inside `MUSIC_PLAYLIST`.
- **University Project Reflections:** Edit `myContributionPlaceholder` and `whatILearnedPlaceholder` inside `UNIVERSITY_PROJECTS`.
- **Ocean Bottle Quotations:** Add, edit, or remove your literary quotations and author attributions inside **`src/data/bottleQuotes.js`**.
- **Secret Message Delivery (Formspree):**
  1. Create a free form at [https://formspree.io/](https://formspree.io/).
  2. Copy your endpoint URL (`https://formspree.io/f/xxxxxxxx`).
  3. Paste it into `SECRET_MESSAGE_CONFIG.formspreeEndpoint` inside `src/data/journalData.ts`.
  4. The message form includes Formspree's `_gotcha` honeypot as an extra spam trap. It can filter simple bots, but it does not verify who sent a message or prevent every spam submission.

---

## Previewing & Publishing to GitHub Pages

Source repository (deployed to GitHub Pages by this repository's workflow): [https://github.com/Nailaguliyeva/Naila-Guliyeva](https://github.com/Nailaguliyeva/Naila-Guliyeva)

1. Install dependencies & preview locally:
   ```bash
   npm install
   npm run dev
   ```
2. Build static production output (`dist/` uses relative `./` paths and `.nojekyll`):
   ```bash
   npm run build
   ```
3. Commit and push changes to GitHub:
   ```bash
   git add .
   git commit -m "Complete scrapbook journal redesign with 3D bookshelf and 12-color wheel"
   git push -u origin main
   ```
