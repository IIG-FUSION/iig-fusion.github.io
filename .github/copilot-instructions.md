# Repository guide

## Build, development, and checks

Run commands from the repository root unless noted:

- `just` installs dependencies, prepares the SQL.js WASM files, and starts the Vite development server.
- `npm run dev --prefix iig-fusion` starts Vite after dependencies and WASM assets are prepared.
- `npm run build --prefix iig-fusion` runs the TypeScript project build and Vite production build.
- `npm run lint --prefix iig-fusion` runs ESLint.
- `just build-ci` performs the clean CI install, prepares WASM assets, and builds the site.

The app does not currently define a test script or test runner, so there is no single-test command.

The SQL playground and database exercises require `sql.js`'s WASM files at `iig-fusion/public/sql-wasm`. `just prepare-wasm` copies them from installed dependencies; `just` and `just build-ci` include this preparation.

## Architecture

- The GitHub Pages app is the Vite/React application in `iig-fusion/`. The repository-root `vanilla/` directory contains separate legacy static content; app routes and shared React UI belong in `iig-fusion/src/`.
- `src/main.tsx` imports the global stylesheet and mounts the React Router configured in `src/routes.tsx`. `App.tsx` provides the site shell; route objects nest subject pages and use `handle.navSection` to associate pages with the navigation sections in `NavBar.tsx`.
- Subject pages live under `src/components/<Subject>/`. Route additions normally need both a route entry and a navigation link, except for pages such as SQL exercises whose index/catalog generates navigation.
- The database exercise catalog in `Databases/Exercises/exerciseCatalog.ts` defines exercise order, metadata, and lesson components. It drives both the exercise index and lesson routes; previous/next navigation derives from this order. Add or reorder exercises in the catalog rather than hard-coding neighbor links in lesson components.
- SQL exercises use a shared progress context and `useSqlExercise` hook around the SQL.js database provider. Lesson-specific seed statements live in `Exercises/sql/`; reusable exercise UI lives in `Exercises/components/`; lesson pages live in `Exercises/lessons/`. Progress (draft queries and manual completion marks) is stored in browser `localStorage`, keyed by exercise slug.
- GitHub Actions deploys the Vite build to GitHub Pages and copies `dist/index.html` to `dist/404.html` for SPA route fallback. Keep the Vite base path, WASM asset location, and deployment setup consistent when changing hosting paths.

## Conventions specific to this repository

- Use the existing React Router route-object structure and `react-router` imports. Keep section navigation metadata on the parent subject route.
- Pages are React components in `.tsx` files. Shared page behavior should be composed into hooks/components while lesson markup remains free to vary.
- Global styles are Sass partials under `src/styles/`, imported through `main.scss`. Component-specific styles use colocated `.module.scss` files; existing global styles and legacy class names are not CSS modules.
- Keep each hook or component's input and return interfaces explicit with TypeScript types.
- Exercise slugs are persistent identifiers: they form URLs and localStorage keys. Preserve existing slugs when changing titles or exercise order.
- Configure SQL.js with the existing `SQLJsProvider`/`useSQLJs` context and WASM `locateFile` path. Prepare the ignored public WASM assets using the Justfile rather than committing generated copies.
