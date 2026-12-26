# Common Node Modules Policy

## Purpose

This repository hosts official websites for apps under `https://kouheiichikawa.github.io/policy/`.
Each app directory is a public site root, for example `TurfOfAngel/`.

Node dependencies are shared at the repository root so every Node-based app can resolve the same installed packages without keeping a separate `node_modules` directory inside each app folder.

## Directory Rules

- Public app sites live in app folders such as `TurfOfAngel/`, `Ei-Oh-Den/`, and `Shinso_Gakuen/`.
- App-specific site policies should live in `.github/specs/<app-folder>.md` when a site has non-obvious URL, build, asset, or design rules.
- Before changing an app site, read this common policy and the app-specific spec if it exists.
- Repository-root `common/` is the public shared asset path for assets reused by multiple sites.
- Public pages may reference `../common/...`, `./common/...`, or `/policy/common/...` for intentionally public shared assets.
- Browser-readable assets in `common/` are URL-addressable by design.
- Shared Node dependencies live in repository-root `node_modules/`.
- Private project specifications live in `.github/specs/`.
- The repository-root `package-lock.json` is the only npm lockfile for shared workspace installs.

## npm Workspace Rules

The repository root `package.json` defines npm workspaces for Node-based app folders.

## Shared installation (2026-12-26)

Use one physical installation at D:\policy\node_modules and one root package-lock.json. Run npm ci from the root. Add dependencies with npm install <package> --workspace Musou and run npm run build:musou for Musou. Keep Vite versions aligned and site caches under the root installation. npm may use nested directories inside that installation for transitive dependencies.

Keep common for public assets only. npm ci removes a root junction targeting common/node_modules. Dependency sharing does not require rebuilding or redesigning other websites.

Current workspace:

- Musou

- `Ei-Oh-Den`
- `Shinso_Gakuen`
- `TurfOfAngel`

When adding another Node-based app site, add its folder name to the root `workspaces` array.

## Commands

Install shared dependencies from the repository root:

```bash
npm install
```

Do not run `npm install` inside app folders for normal development, because that recreates app-local `node_modules/`.

Run the Turf of Angel development server from the repository root:

```bash
npm run dev:turf-of-angel
```

Run the Ei-Oh-Den development server from the repository root:

```bash
npm run dev:ei-oh-den
```

Run the Shinso Gakuen development server from the repository root:

```bash
npm run dev:shinso-gakuen
```

Build Turf of Angel from the repository root:

```bash
npm run build:turf-of-angel
```

Build Ei-Oh-Den from the repository root:

```bash
npm run build:ei-oh-den
```

Build Shinso Gakuen from the repository root:

```bash
npm run build:shinso-gakuen
```

`Shinso_Gakuen/privacy-policy.html` is a fixed public URL. Its Vite source is under `Shinso_Gakuen/app/`, and the production build writes the static HTML back to `Shinso_Gakuen/privacy-policy.html`.

The app-local commands still work from inside `Ei-Oh-Den/`, `Shinso_Gakuen/`, and `TurfOfAngel/`, because Node resolves packages by walking up to the repository-root `node_modules/`.

## Access Policy

`.github/specs/` is repository-internal documentation and must not be linked from public pages.
`.github/scripts/` is for local development helpers only and must not be linked from public pages.

## App-Specific Specs

Existing app-specific specs:

- `Shinso_Gakuen`: `.github/specs/Shinso_Gakuen.md`

Create or update an app-specific spec when a site gains special handling such as fixed legacy URLs, generated image assets, shared asset references, or a distinct build/deploy flow.
## Production build for all sites

Run `npm ci` then `npm run build` from the repository root. The GitHub Pages job follows this with `python .github/scripts/optimize-pages.py` (Pillow 12.2.0) once on the fresh build. Use `npm run preview` and open `/policy/<site>/`. Only `_site/` is deployed. Source assets remain intact.

- Musou uses its own React and GSAP components. Other application builds bundle the shared reader with their existing React runtime.
- The root Vite multi-page build includes the editorial sites. The shared React reader supplies page navigation and GSAP reveals. Keep the original DOM and classic scripts for localized content and game-specific features.
- The Silver Wings canonical path is `gin_no_tsubasa/`. Retired redirects are excluded.
- Add any new site to the appropriate list in `.github/scripts/build-pages.mjs`. Check localized routes, privacy links and dynamic assets after optimization.

## React pages and motion

- Edit the React components under each site's `views/` (including `views/en/`), or `.github/pages/views/` for the root policy. Keep the matching HTML shell and its `<!--react-page-->` slot. The build renders these pages to static HTML using the shared React and esbuild installation.
- Run `npm run dev` from the repository root to build and preview the complete site at `/policy/`. Restart after editing static pages. Do not serve source HTML directly.
- Use `.github/pages/direction.jsx` and `direction.css` for title-specific effects, and Musou's own entry for Musou. Preserve reduced-motion behavior and test both language routes.
