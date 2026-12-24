// Runs before `next build` (npm "prebuild"). Cloudflare Workers Builds checks
// the repo out with --depth 1, so `git log` in src/app/sitemap.ts finds no
// history and every URL got the build time as its lastmod. Fetch the commit
// history (trees only, no file contents: a few seconds) so each page keeps
// the date it last changed. A full clone, or no git at all, is left alone.
import { execSync } from "node:child_process";

const run = (cmd) => execSync(cmd, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();

try {
  if (run("git rev-parse --is-shallow-repository") === "true") {
    run("git fetch --quiet --unshallow --filter=blob:none");
    console.log(`[unshallow] fetched history: ${run("git rev-list --count HEAD")} commits`);
  }
} catch (err) {
  // The sitemap falls back to build time; never fail the build over this.
  console.log(`[unshallow] skipped: ${String(err?.message ?? err).split("\n")[0]}`);
}
