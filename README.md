# Zaha UI

Zaha is an early-stage React UI collection inspired by fluid forms, expressive movement, and architectural design. This repository contains the component package and its Next.js showcase.

## Status

Zaha is a work in progress. The package name `@zaha-ui/react` is provisional and the package has **not** been published to npm. Its API may change. The existing property demo pages remain in the repository while the showcase evolves.

## Get started

Requires Node.js 22.21 or later and npm.

```sh
npm ci
npm run dev
```

Visit [localhost:3000](http://localhost:3000). To build the showcase as a static site, run `npm run build`; the output is written to `out/`.

## Use the local package

The package is in `packages/zaha-ui`. Run `npm run build:ui` first to generate JavaScript, type declarations, and CSS. For local experimentation from another React application, install it using a relative filesystem path:

```sh
npm install ../path-to-this-repository/packages/zaha-ui
```

Replace the path with the actual relative path. React and React DOM are peer dependencies. Then import the components and stylesheet:

```jsx
import { Button, Card } from '@zaha-ui/react';
import '@zaha-ui/react/styles.css';

export function Example() {
  return <Card><h2>Make room for more.</h2><Button>Explore</Button></Card>;
}
```

The initial exports are `Button`, `Card`, `Section`, `Badge`, `Input`, `Dialog`, `Navigation`, and `Surface`. Run `npm run typecheck` to check the showcase and generated package types. See the [component documentation](https://banna-apartments.henokwon.workers.dev/docs/) for examples, accessibility notes, and theming, or visit `/docs/` when running locally. The CSS custom properties in `packages/zaha-ui/src/styles.css` can be overridden to adapt the visual theme. Three.js is used by the showcase artwork and is not a dependency of the component package.

For example, after importing `@zaha-ui/react/styles.css`:

```jsx
import { Surface } from '@zaha-ui/react';

<Surface preset="flow">
  <h2>Room to imagine.</h2>
  <a href="/work">Explore work</a>
</Surface>
```
## Project layout

- `packages/zaha-ui/` — React primitives and CSS tokens.
- `app/page.tsx` and `app/zaha.css` — the showcase.
- `app/components/ZahaSculpture.tsx` — optional showcase artwork, dynamically loading Three.js.

The 3D artwork falls back to CSS when motion is reduced or WebGL is unavailable. Contributions should support keyboard navigation and reduced motion, and avoid requiring Three.js for ordinary components.


## Design research

Read the [design and mathematical principles](docs/design-principles.md), and open `/lab/` locally to explore parametric shapes and the `Surface` component. `Surface` supports `calm` and `flow` presets; content stays outside its decorative shape. The React-independent geometry functions are available from `@zaha-ui/react/geometry`, although the containing package is currently distributed as the React package.

## Testing

Run `npm test` for component behavior tests and `npm run typecheck` for TypeScript checks. For browser tests, install Chromium once with `npx playwright install chromium`, then run `npm run test:e2e`. Playwright starts a local development server and tests desktop and mobile viewports, keyboard navigation, and reduced motion.

CI runs type checks, component tests, browser tests, and the production build on pushes to main and pull requests.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Please open an issue to discuss significant changes before starting work. Keep components reusable and document API changes.

## License

The project code is available under the [MIT License](LICENSE). Third-party dependencies and external assets have their own licenses. The legacy property demo uses external stock imagery that is not included under this project's MIT license.
