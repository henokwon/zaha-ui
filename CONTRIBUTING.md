# Contributing to Zaha

Thank you for helping shape Zaha. For significant changes, open an issue first to discuss the idea and API. For small fixes, a focused pull request is welcome.

1. Install Node.js 22.21 or newer and run `npm ci`.
2. Run `npm run dev` and inspect your change in the showcase.
3. Run `npm test`, `npm run typecheck`, `npm run test:e2e`, and `npm run build` before submitting. Install the browser once with `npx playwright install chromium`.
4. Use a short, action-oriented commit title. Briefly describe changes and checks.

Use semantic HTML, preserve visible keyboard focus, respect reduced-motion preferences, and test responsive layouts. Keep Three.js optional for users of the core component package. Do not commit credentials or private content. By submitting a contribution, you agree for it to be distributed under the project's MIT license.
