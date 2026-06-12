# Svelte Repl 01

Svelte Repl for:

v2.62+ has issues with `platform.env` typings due to them being declared twice.

In the subdir `working` is a basic implementation with v2.57.1 that works without issues. All deps are latest version, except sveltekit which is v2.57.1 to avoid the typing issues.

In the subdir `broken` is the same code with v2.58.0 that has the typing issues. All deps are latest version, except sveltekit which is v2.58.0 - the bug persists at least until v2.63.0 (latest version as of now).

Both are basically the same and have a binding for the CF_VERSION_METADATA env var. Both were initialized the following way:

1. `pnpx sv create` - choose "adapters" add-on only, and "Cloudflare" adapter - the rest is default
2. `pnpm add -D @types/node` so wrangler types shuts the hell up about missing types
3. Add the `version_metadata` field to `wrangler.jsonc` with the binding `CF_VERSION_METADATA` (see the `wrangler.jsonc` files for the exact content)
4. Added `hooks.server.ts` and ran `pnpm run gen` to generate worker types

## Use

1. Clone the repo
2. `cd working`
3. `pnpm install` (If in VSC, reload Window)
4. `pnpm dev`
5. Open `src/hooks.server.ts` and check for type errors on `platform.env.CF_VERSION_METADATA` (should be no errors)

6. Repeat steps 2-5 for the `broken` subdir, and check for type errors on `platform.env.CF_VERSION_METADATA` (should be errors)
