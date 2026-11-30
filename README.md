# Horizontal-scroll portfolio — React + WebGL

A fast, horizontal-scrolling developer portfolio with a live WebGL shader background, built with React 19 and Vite. No animation libraries: one shared `requestAnimationFrame` loop drives everything.

**Live demo:** [scroll-portfolio-template.vercel.app](https://scroll-portfolio-template.vercel.app/) (placeholder content)

![Hero](docs/preview.jpg)
![Experience](docs/preview-experience.jpg)
![Projects](docs/preview-projects.jpg)

## Features

- **Horizontal scroll on desktop.** Native vertical scroll is mapped to a horizontal track, so mouse wheels, trackpads (including sideways swipes), the keyboard (← →) and the scrollbar all work.
- **WebGL shader background.** Domain-warped noise that bends around the cursor, drifts as you scroll and takes on each experience or project card's color on hover. Falls back to a CSS gradient when WebGL isn't available.
- **Sections:** hero, skills marquee, about with count-up stats, experience, projects, certificates and contact.
- **Projects as browser windows.** Each project card has a URL bar, a generative cover in the project's colors, type, year, description, tech tags and an optional link.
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

## Quick start

Requires Node.js 18 or later.

```bash
git clone https://github.com/malik-mueez/scroll-portfolio-template.git
cd scroll-portfolio-template
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # production build in dist/, ready for any static host
npm run preview    # serve the build locally
```

## Make it yours

1. **Content:** edit `src/data.js`, which holds the name, role, experience, projects, certificates, skills, contact details and social links. It ships with placeholder content.
2. **Colors and fonts:** edit the `:root` variables at the top of `src/styles.css`. To change the accent, also update `ACCENT` in `src/lib/engine.js` (used by the shader).
3. **Sections:** reorder or remove panels in `src/App.jsx`. Each panel is a component in `src/components/Sections.jsx`.
4. **Favicon:** replace `public/favicon.svg` and `public/apple-touch-icon.png`.

> **Make it your own.** The code is MIT-licensed, so use it however you like. The content in `src/data.js` is placeholder text, and the name and logo are the author's, so swap in your own details before you publish.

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
    Sections.jsx             Hero, Skills, About, Experience, Projects, Certificates, Contact
    LabCanvas.jsx            generative art on the project and certificate cards
```

## How the horizontal scroll works

`HorizontalScroll` measures the track's width and gives the page a spacer that tall (`track width − viewport width + viewport height`). The track is `position: fixed`, and every frame it moves to `translateX(-scrollY)`, eased toward the target. Because the browser still scrolls natively, every input method, `scrollTo` and the scrollbar keep working, with no hijacked wheel events.

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Code: [MIT](LICENSE) © 2026 Malik Mueez.
Fonts: [Space Grotesk](https://github.com/floriankarsten/space-grotesk) and [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono), both under the SIL Open Font License, bundled through [Fontsource](https://fontsource.org).
