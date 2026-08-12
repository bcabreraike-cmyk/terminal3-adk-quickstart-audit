import {
  T3nClient,
  setEnvironment,
  loadWasmComponent,
  eth_get_address,
  metamask_sign,
  createEthAuthInput,
  fetchTrustedManifest,
} from "@terminal3/t3n-sdk";

// The docs currently say "testnet", while SDK 4.35.1 names the public
// pre-production network "sandbox" and requires a verified trust anchor.
setEnvironment("sandbox");

const apiKey = process.env.T3N_API_KEY;
if (!apiKey) throw new Error("T3N_API_KEY is required");

try {
  const wasmComponent = await loadWasmComponent();
  const address = eth_get_address(apiKey);
  const t3n = new T3nClient({
    trustAnchor: await fetchTrustedManifest("sandbox"),
    wasmComponent,
    handlers: {
      EthSign: metamask_sign(address, undefined, apiKey),
    },
  });

  await t3n.handshake();
  const did = await t3n.authenticate(createEthAuthInput(address));

  console.log(JSON.stringify({
    connected: true,
    address,
    tenantDid: did.value,
  }));
} catch (error) {
  console.error(JSON.stringify({
    connected: false,
    name: error?.name ?? "Error",
    message: error?.message ?? String(error),
    stack: error?.stack?.split("\\n").slice(0, 8).join("\\n"),
  }, null, 2));
  process.exitCode = 1;
}
