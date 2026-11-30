# Horizontal-scroll portfolio — React + WebGL

A fast, horizontal-scrolling developer portfolio with a live WebGL shader background, built with React 19 and Vite. No animation libraries: one shared `requestAnimationFrame` loop drives everything.

**Live demo:** [malik-mueez.github.io/scroll-portfolio-template](https://malik-mueez.github.io/scroll-portfolio-template/) (placeholder content)

![Hero](docs/preview.jpg)
![Experience](docs/preview-experience.jpg)

## Features

- **Horizontal scroll on desktop.** Native vertical scroll is mapped to a horizontal track, so mouse wheels, trackpads (including sideways swipes), the keyboard (← →) and the scrollbar all work.
- **WebGL shader background.** Domain-warped noise that bends around the cursor, drifts as you scroll and takes on each experience card's color on hover. Falls back to a CSS gradient when WebGL isn't available.
- **Intro loader** with a wordmark, a split-letter hero, a custom cursor, a scroll-linked word reveal, count-up stats and small generative-art canvases.
- **Phone layout.** Below 768px it becomes a normal vertical page with swipeable card rows.
- **Accessible defaults.** Respects `prefers-reduced-motion`, uses real links and headings, and gives the hero an `aria-label`.
- **One content file.** All text lives in `src/data.js`.

## Performance

| | |
|---|---|
| JS (gzipped) | ~76 KB, most of it React |
| Dependencies | `react`, `react-dom` and two self-hosted font packages |
| Re-renders while scrolling | none: animations write to the DOM through refs |
| Shader | rendered at 50–70% resolution, `mediump`, low-power GPU hint |
| Canvases | draw only while on screen |
| Caching | `vercel.json` sets one-year immutable caching on `/assets` |

## Quick start

Requires Node.js 18 or later.

```bash
git clone https://github.com/malik-mueez/scroll-portfolio-template.git
cd scroll-portfolio-template
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # production build in dist/
npm run preview    # serve the build locally
```

## Make it yours

1. **Content:** edit `src/data.js`, which holds the name, role, experience, certificates, skills, contact details and social links. (`src/data.demo.js` holds the made-up content used by the live demo; `DEMO=1 npm run build` builds with it.)
2. **Colors and fonts:** edit the `:root` variables at the top of `src/styles.css`. To change the accent, also update `ACCENT` in `src/lib/engine.js` (used by the shader).
3. **Sections:** reorder or remove panels in `src/App.jsx`. Each panel is a component in `src/components/Sections.jsx`.
4. **Favicon:** replace `public/favicon.svg` and `public/apple-touch-icon.png`.

> **Please replace the personal content.** The code is MIT-licensed, so use it however you like. The name, résumé details, contact information and logo in `src/data.js` and `public/` describe a real person, so swap in your own before you publish.

## Deploy your own copy

**Vercel (recommended):** push to GitHub, then go to [vercel.com/new](https://vercel.com/new) and import the repo. Vite is detected automatically.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/malik-mueez/scroll-portfolio-template)

**GitHub Pages:** the included workflow (`.github/workflows/deploy-pages.yml`) builds the demo on every push to `master`. In your fork, open Settings → Pages and set Source to "GitHub Actions". Remove `DEMO: "1"` from the workflow to publish your own content instead.

**Anywhere else:** run `npm run build` and upload the `dist/` folder to any static host (Netlify, Cloudflare Pages, GitHub Pages).

## Project structure

```
src/
  data.js                    all site content
  styles.css                 all styling and theme variables
  App.jsx                    panel order
  lib/engine.js              shared animation loop and state
  components/
    HorizontalScroll.jsx     vertical scroll → horizontal track
    ShaderBackground.jsx     WebGL background
    Chrome.jsx               loader, wordmark, cursor, nav, progress bar
    Sections.jsx             Hero, Skills, About, Experience, Certificates, Contact
    LabCanvas.jsx            generative art on the certificate cards
```

## How the horizontal scroll works

`HorizontalScroll` measures the track's width and gives the page a spacer that tall (`track width − viewport width + viewport height`). The track is `position: fixed`, and every frame it moves to `translateX(-scrollY)`, eased toward the target. Because the browser still scrolls natively, every input method, `scrollTo` and the scrollbar keep working, with no hijacked wheel events.

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Code: [MIT](LICENSE) © 2026 Mueez Ur Rehman.
Fonts: [Space Grotesk](https://github.com/floriankarsten/space-grotesk) and [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono), both under the SIL Open Font License, bundled through [Fontsource](https://fontsource.org).
