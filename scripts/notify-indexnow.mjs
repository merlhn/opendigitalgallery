import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const KEY = "c332db8348b74bb49a16da5ee45f86a1";
const HOST = "opendigitalgallery.com";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const SITEMAP_PATH = "src/app/sitemap.ts";

function log(msg) {
  console.log(`[indexnow] ${msg}`);
}

async function extractUrls() {
  const src = await readFile(resolve(process.cwd(), SITEMAP_PATH), "utf8");
  const matches = [...src.matchAll(/url:\s*`\$\{SITE_URL\}(\/[^`]*)`/g)];
  const paths = [...new Set(matches.map((m) => m[1]))];
  return paths.map((p) => `https://${HOST}${p}`);
}

async function main() {
  const isPostbuild = process.env.npm_lifecycle_event === "postbuild";
  // Production builds only: Cloudflare Workers Builds on main (the host),
  // or a Vercel production build (the previous host).
  const production =
    process.env.WORKERS_CI_BRANCH === "main" || process.env.VERCEL_ENV === "production";
  if (isPostbuild && !production) {
    log(`skip postbuild outside a production build (WORKERS_CI_BRANCH=${process.env.WORKERS_CI_BRANCH ?? "unset"})`);
    return;
  }

  const urlList = await extractUrls();
  if (urlList.length === 0) {
    log("no URLs parsed from sitemap.ts — aborting (not failing build)");
    return;
  }

  log(`submitting ${urlList.length} URLs`);

  const body = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList };
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (res.status === 200 || res.status === 202) {
    log(`OK (${res.status})`);
    return;
  }

  const text = await res.text().catch(() => "");
  log(`non-OK response ${res.status}: ${text.slice(0, 500)}`);
}

main().catch((err) => {
  log(`fatal: ${err?.message ?? err}`);
});
