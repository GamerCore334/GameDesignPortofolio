# Saad’s Design Room

A game design portfolio built with Vite, HTML, CSS, and JavaScript. The V2 review is on the `portfolio/v2-workbench` branch.

## Run locally

Use Node.js 22.12 or newer and npm.

```sh
git clone --branch portfolio/v2-workbench https://github.com/GamerCore334/GameDesignPortofolio.git
cd GameDesignPortofolio
npm ci
npm run dev
```

Open the Local URL printed by Vite, normally `http://localhost:5173/`. In an existing clone, run `git fetch origin` and `git switch --track origin/portfolio/v2-workbench` to check out the branch for the first time.

### Build and test

```sh
npm test
npm run build
npm run preview -- --port 4173 --strictPort
```

Open `http://localhost:4173/`. The static build lives in `dist/`. To start an authenticated Cloud preview, use the hostname from the environment’s configured preview URL.

```sh
PORTFOLIO_PREVIEW_HOST=YOUR_PREVIEW_HOSTNAME npm run preview -- --host 0.0.0.0 --port 3000 --strictPort
```

## Edit the portfolio

- `src/content.js` holds the bio, contact and résumé URLs, project and archive copy, and shelf asset names and poses.
- `src/styles.css` holds the palette, layout, and transparent hit silhouettes for the shelf.
- `src/main.js` renders the content and handles the Work showcase.
- `src/play-lab.js` handles pointer capture, stacking, tap placement, keys, Reset, and resize. `src/physics.js` clamps rotated props and computes the short release glide.
- `public/media/` holds game captures, original illustrations, transparent props, and cursor artwork.

The shelf accepts drag and drop, or select a prop and tap open space. Tab focuses each prop, arrow keys move it, and Shift plus an arrow takes a larger step. Escape clears a selection or grab. Reset restores the opening composition. A system reduced-motion preference removes gliding and switches Work to stacked cards.

See the [content checklist](CONTENT-CHECKLIST.md) for assets and copy to verify during review.
