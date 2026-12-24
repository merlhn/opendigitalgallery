// One-time setup for the Search Console job (.github/workflows/search-console.yml).
// Run it yourself, in a terminal, with the OAuth client file from Google Cloud:
//
//   node scripts/gsc-auth.mjs            (finds the newest client_secret_*.json in ~/Downloads)
//   node scripts/gsc-auth.mjs <file>     (or name the file)
//
// It opens Google's consent page in the browser, takes the answer on a local
// port, checks that the account can see the Search Console property, and saves
// client id, client secret and refresh token as the GSC_OAUTH secret of the
// GitHub repo (through `gh secret set`). Nothing secret is printed.
import { createServer } from "node:http";
import { readFile, readdir } from "node:fs/promises";
import { existsSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { randomBytes, createHash } from "node:crypto";
import { spawn, execFileSync } from "node:child_process";

const REPO = "merlhn/opendigitalgallery";
const SCOPE = "https://www.googleapis.com/auth/webmasters";
const PROPERTY = "sc-domain:opendigitalgallery.com";

// The file given, or else the newest client_secret_*.json in ~/Downloads.
async function clientFile() {
  const given = process.argv[2];
  if (given && existsSync(given)) return given;
  const dir = join(homedir(), "Downloads");
  const found = (await readdir(dir))
    .filter((f) => /^client_secret_.*\.json$/.test(f))
    .map((f) => join(dir, f))
    .sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs);
  return found[0];
}
const file = await clientFile();
if (!file) {
  console.error("İndirilenler klasöründe client_secret_….json bulunamadı. Google Cloud > Clients > odg-cli satırından JSON'u indir.");
  process.exit(1);
}
console.log(`İstemci dosyası: ${file}`);
const json = JSON.parse(await readFile(file, "utf8"));
const client = json.installed ?? json.web;
if (!client?.client_id || !client?.client_secret) {
  console.error("Dosyada client_id / client_secret yok. Google Cloud'dan 'Desktop app' istemcisinin JSON'unu indir.");
  process.exit(1);
}

const b64url = (buf) => buf.toString("base64url");
const verifier = b64url(randomBytes(32));
const challenge = b64url(createHash("sha256").update(verifier).digest());
const state = b64url(randomBytes(16));

const server = createServer();
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const redirectUri = `http://127.0.0.1:${server.address().port}`;

const auth = new URL("https://accounts.google.com/o/oauth2/v2/auth");
auth.search = new URLSearchParams({
  client_id: client.client_id,
  redirect_uri: redirectUri,
  response_type: "code",
  scope: SCOPE,
  access_type: "offline",
  prompt: "consent",
  state,
  code_challenge: challenge,
  code_challenge_method: "S256",
}).toString();

const code = await new Promise((resolve, reject) => {
  server.on("request", (req, res) => {
    const url = new URL(req.url, redirectUri);
    const got = url.searchParams.get("code");
    const ok = got && url.searchParams.get("state") === state;
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(ok ? "<p>İzin alındı. Bu sekmeyi kapatıp terminale dönebilirsin.</p>" : "<p>İzin alınamadı. Terminale bak.</p>");
    server.close();
    ok ? resolve(got) : reject(new Error(url.searchParams.get("error") ?? "beklenmeyen yanıt"));
  });
  console.log("Tarayıcıda Google izin sayfası açılıyor. Açılmazsa bu adresi kopyalayıp aç:\n");
  console.log(auth.toString() + "\n");
  spawn("open", [auth.toString()], { stdio: "ignore", detached: true }).on("error", () => {});
});

const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
  method: "POST",
  headers: { "Content-Type": "application/x-www-form-urlencoded" },
  body: new URLSearchParams({
    code,
    client_id: client.client_id,
    client_secret: client.client_secret,
    redirect_uri: redirectUri,
    grant_type: "authorization_code",
    code_verifier: verifier,
  }),
});
const token = await tokenRes.json();
if (!token.refresh_token) {
  console.error(`Yenileme anahtarı alınamadı: ${token.error ?? tokenRes.status} ${token.error_description ?? ""}`);
  process.exit(1);
}

// The account must see the property, or the job would only fail later.
const sites = await fetch("https://www.googleapis.com/webmasters/v3/sites", {
  headers: { Authorization: `Bearer ${token.access_token}` },
}).then((r) => r.json());
const site = sites.siteEntry?.find((s) => s.siteUrl === PROPERTY);
if (!site) {
  console.error(`Bu Google hesabı ${PROPERTY} mülkünü görmüyor. Search Console'un sahibi olan hesapla izin ver.`);
  process.exit(1);
}
console.log(`Mülk bulundu: ${site.siteUrl} (${site.permissionLevel})`);

const secret = JSON.stringify({
  client_id: client.client_id,
  client_secret: client.client_secret,
  refresh_token: token.refresh_token,
});
execFileSync("gh", ["secret", "set", "GSC_OAUTH", "--repo", REPO], { input: secret, stdio: ["pipe", "inherit", "inherit"] });
console.log("GSC_OAUTH GitHub'a kaydedildi. Bu pencereyi kapatabilirsin.");
