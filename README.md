# Saad’s Design Room

Saad Ahmed’s game design portfolio and an interactive physics desk. The site uses Vite, HTML, CSS, and JavaScript.

## Run locally

Use Node.js 20.19+ or 22.12+ and npm.

```sh
git clone --branch portfolio/v1-prototype https://github.com/GamerCore334/GameDesignPortofolio.git
cd GameDesignPortofolio
npm ci
npm run dev
```

Open `http://localhost:5173/`. In an existing clone, run `git fetch origin` and `git switch --track origin/portfolio/v1-prototype` to check out the review branch for the first time.

### Build and preview

```sh
npm test
npm run build
npm run preview -- --port 4173 --strictPort
```

Open `http://localhost:4173/`. Vite writes the static build to `dist/`. For an authenticated Cloud preview on port 3000, take the hostname from the configured preview URL and start the server with it after building.

```sh
PORTFOLIO_PREVIEW_HOST=YOUR_PREVIEW_HOSTNAME npm run preview -- --host 0.0.0.0 --port 3000 --strictPort
```

## Edit the portfolio

| File | What to edit |
| --- | --- |
| `index.html` | Header and résumé link, hero, process notes, About, Play Lab labels, and contact links |
| `src/content.js` | Selected Work and archive text, media filenames, alt text, and verified destinations |
| `src/styles.css` | Layout, colors, typography, media treatments, and responsive styles |
| `src/play-lab.js` | Pointer and keyboard controls, cutout starting positions, and relative weights |
| `src/physics.js` | Collision bounds, release velocity, restitution, damping, and motion limits |
| `public/media/` | Game captures, portrait, concept illustrations, cutouts, and cursor images |

To replace a cutout, update its image in `index.html`. Use a square image with transparency around the shape. If the new silhouette changes, adjust the collision circles for that cutout in `src/play-lab.js`. Each circle uses center offsets and a radius as fractions of image width.

## Controls and checks

Drag a cutout slowly to place it. Release while moving quickly to flick it. With a keyboard, use Tab to focus a cutout and the arrow keys to move it. Shift plus an arrow takes a larger step. Escape releases a held cutout. Reset restores all three starting positions. The system’s reduced-motion preference switches the desk to direct placement and disables entrance effects.

`npm test` covers the release threshold, speed limits, rotated collision shapes, wall rebound, collision impulses, settling, and direct placement.

## Media and sources

- The hero and Save Your Lucky Number card use stills from Saad’s itch.io page. The game and its published credits are available there. [Save Your Lucky Number](https://saadiiigames.itch.io/save-your-lucky-number)
- The archive screenshots, portrait, and résumé link come from Saad’s existing portfolio. The Brick Breaker summary draws on the original screenshot and résumé. [Original portfolio](https://predeploy-8fdce9a3-saadgames-x8ddpaua-6zgdhrgtopmkry64.manus.space/#work)
- Find the Difference and Little Town Learning use labeled concept illustrations while original captures, editor footage, and builds are unavailable. The Behind the Build comparison uses illustrative grocery items. The six archive entries have screenshots and omit play links because build destinations are unverified.
- The Play Lab cutouts are original stand-ins inspired by the featured projects. Pillowfort informed the grid, tilted media, and sticker treatment. [Pillowfort](https://labs.google.com/pillowfort/about)
