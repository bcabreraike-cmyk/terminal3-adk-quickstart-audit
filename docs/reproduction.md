# Reproduction record

## Observed

- SDK: `@terminal3/t3n-sdk` 4.35.1
- Runtime: Node.js 24.14.0
- Date tested: 2026-08-12
- Network: Terminal 3 sandbox
- Result after correction: authenticated successfully

## Failure path from the visible Quickstart

1. Install the SDK.
2. Set the environment as the page shows.
3. Construct `T3nClient` with only `wasmComponent` and `handlers`.
4. The client constructor throws `T3nConfigError` because `trustAnchor` is mandatory.

## Working path

1. Import `fetchTrustedManifest`.
2. Use `setEnvironment("sandbox")`, matching the current package README.
3. Pass `trustAnchor: await fetchTrustedManifest("sandbox")` to `T3nClient`.
4. Run `handshake()` and `authenticate()`.

The API key is read from the process environment and is never printed, stored, or committed.
