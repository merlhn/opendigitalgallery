interface Env {
  GITHUB_TOKEN: string;
}

const WORKFLOWS = "https://api.github.com/repos/merlhn/opendigitalgallery/actions/workflows";

// Which workflow each cron in wrangler.jsonc starts.
const SEARCH_CONSOLE_CRON = "0 5 * * *";

export default {
  async scheduled(event: ScheduledController, env: Env): Promise<void> {
    const job =
      event.cron === SEARCH_CONSOLE_CRON
        ? { file: "search-console.yml", inputs: {} }
        : { file: "instagram.yml", inputs: { dry: "false" } };
    const res = await fetch(`${WORKFLOWS}/${job.file}/dispatches`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.GITHUB_TOKEN}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "generic-client",
      },
      body: JSON.stringify({ ref: "main", inputs: job.inputs }),
    });
    // GitHub answers 204 on success; anything else fails the invocation so it shows in the logs.
    if (res.status !== 204) {
      throw new Error(`${job.file} dispatch failed: ${res.status} ${await res.text()}`);
    }
  },
};
