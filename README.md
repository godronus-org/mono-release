# mono-release

pnpm monorepo of three FastEdge apps, released independently by release-please.

- Commit with [Conventional Commits](https://www.conventionalcommits.org) (`fix:`, `feat:`).
  A commit releases the app(s) whose `apps/<app>/` files it touches.
- Each app gets its own release PR. Merging it tags `<app>-<version>` and
  attaches `<app>.wasm` to that GitHub Release.
- Changes outside `apps/` (SDK bump, tsconfig) release nothing on their own.

Build locally: `pnpm install && pnpm build`.
