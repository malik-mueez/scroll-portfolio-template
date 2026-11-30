# Contributing

Thanks for wanting to help.

## Reporting a bug

Open an issue that includes:

- what you expected and what happened
- your browser, OS and screen size (many bugs are layout-specific)
- a screenshot or screen recording, if you can

## Pull requests

1. Fork the repo and create a branch: `git checkout -b fix/short-description`
2. `npm install`, then `npm run dev`, and make your change
3. Check that `npm run build` passes, and test desktop (horizontal) and phone width (vertical)
4. Open a pull request that says what changed and why, with a screenshot for visual changes

## Guidelines

- **Keep it light.** Please don't add animation or UI libraries; the zero-dependency loop is the point. Open an issue first if you think one is needed.
- **No re-renders in animation.** Subscribe to the loop in `src/lib/engine.js` and write to the DOM through refs.
- **Content stays in `src/data.js`.** Components shouldn't hard-code personal text.
- **Respect reduced motion.** New animations should check `prefersReducedMotion` or be covered by the CSS rule at the end of `styles.css`.
