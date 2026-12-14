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

- `src/content.js` holds the bio, contact and résumé URLs, project and archive copy, and hero clip names, poster filenames, and video filenames.
- `src/styles.css` holds the palette, layout, and 3D reel transitions.
- `src/main.js` renders the content and handles the Work showcase.
- `src/game-reel.js` controls 3D card selection and preview playback. `src/contact.js` formats the message for the visitor’s email app.
- `public/media/` holds game captures and illustrations. `public/media/clips/` holds the reel’s MP4 files and WebP posters.

The temporary reel contains three original, silent demo clips. To replace a sample, add a 16:9 MP4 and a matching poster to `public/media/clips/` and update its entry in `src/content.js`. On mouse devices, only the hovered front card plays. The Play button supports touch and keyboard, and reduced-motion preferences turn off hover playback and card transitions.

The Contact form opens a prefilled email draft in the visitor’s email app. The direct email and LinkedIn links also work independently of the form.

See the [content checklist](CONTENT-CHECKLIST.md) for assets and copy to verify during review.
