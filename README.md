# Portfolio

React portfolio built with Vite. Use Node.js 24.15 or later in the 24.x series and npm 11. With nvm, run `nvm install` from the project directory to select Node 24.

- `npm ci` installs the locked dependencies.
- `npm start` starts local development at http://127.0.0.1:3000 by default.
- `npm test` runs the navigation test with Vitest and jsdom.
- `npm audit` checks the full dependency tree against current npm advisories.
- `npm run build` generates the static site in `build/`.
- `npm run preview` serves that build locally.

Deploy the contents of `build/`. The entry point uses relative asset URLs so the same build works under a repository subpath.
