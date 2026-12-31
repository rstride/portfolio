# KFS X in the portfolio

The demo comes from [rstride/kfs at c0d29e7](https://github.com/rstride/kfs/tree/c0d29e7cddc3b59e1a0447d8ae07e8649911845e/docs). The portfolio serves it from `public/demos/kfs`. It needs no separate server or GitHub Pages deployment.

- The French and English project pages show a screenshot until the visitor starts the demo. The links ending in `/projects/kfs#demo` boot it directly.
- The guest runs in a same-origin frame. Only the demo document receives the WebAssembly and worker permissions. Both links to KFS from the index use full document navigation to load the article’s frame policy.
- Closing the demo discards the in-memory disk. Scrolling past the demo or hiding the tab suspends the guest without resetting it.

## Refreshing the guest

1. Use a single published revision of the [KFS demo bundle](https://github.com/rstride/kfs/tree/main/docs). Copy `machine/`, `vendor/`, `machine.js`, `mark.svg` and `preview.png` together. Keep the vendor notices with the binaries.
2. Compare upstream changes to `index.html`, `credits.html`, `controls.js` and `style.css` with the portfolio versions. Keep the localized controls, motion settings, offscreen pause and the explicit links to `index.html`. Update the revision in the source links and this note.
3. Check both share images in `public/projects/` if the visible demo changes. The images are 1200 × 630 browser captures of the English and French embeds.
4. Run `npm test` to check the disk and kernel against the boot manifest. With the production build running locally and Playwright installed, run `PORT=3000 node scripts/check-portfolio.cjs` to exercise both launch links and file I/O. Set `CHROMIUM_PATH` when using a custom browser executable.
