# Terminal 3 ADK quickstart audit

Reproducible sandbox quickstart and developer-experience notes for the Terminal 3 Agent Developer Kit (ADK).

## Result

The official Quickstart page currently shows a client configuration that is rejected by the current published SDK (`@terminal3/t3n-sdk` 4.35.1). The SDK now requires a `trustAnchor` and the public pre-production environment is named `sandbox` in the package README.

The corrected example in [`quickstart.mjs`](./quickstart.mjs) authenticates successfully against the sandbox using an API key supplied only through `T3N_API_KEY`.

## Reproduce

Requirements: Node.js 20+, a Terminal 3 sandbox API key, and network access.

```powershell
npm install
$env:T3N_API_KEY = "<paste your key for this shell only>"
node quickstart.mjs
```

Expected shape of the result:

```json
{"connected":true,"address":"0x…","tenantDid":"did:t3n:…"}
```

No API key, private key, or secret is committed to this repository.

## Minimal correction

The page at `https://docs.terminal3.io/developers/adk/get-started/quickstart` currently demonstrates `setEnvironment("testnet")` and constructs `T3nClient` without a trust anchor. With SDK 4.35.1, the equivalent working configuration is:

```js
setEnvironment("sandbox");
const client = new T3nClient({
  trustAnchor: await fetchTrustedManifest("sandbox"),
  wasmComponent,
  handlers: { EthSign: metamask_sign(address, undefined, apiKey) },
});
```

Without `trustAnchor`, the SDK raises `T3nConfigError` before the handshake begins:

> `T3nClient: trustAnchor is required ...`

## Walkthrough reference

The `reference/z-tenant-flight` directory is a local copy of the public Terminal 3 reference contract used by the walkthrough. It is included for inspection and comparison; building the Rust/WASM contract requires the Rust toolchain and target that were not present in the test environment.

## Scope and limitations

This is a small, reproducible DX report, not a claim of production readiness. The test used the sandbox and test credits only. The observed correction should be reflected in the public Quickstart page and/or the SDK release notes so new builders do not hit a configuration error on their first run.
