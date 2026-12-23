interface Env {
  GITHUB_TOKEN: string;
}

const DISPATCH_URL =
  "https://api.github.com/repos/merlhn/opendigitalgallery/actions/workflows/instagram.yml/dispatches";

export default {
  async scheduled(_event: ScheduledController, env: Env): Promise<void> {
    const res = await fetch(DISPATCH_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.GITHUB_TOKEN}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "generic-client",
      },
      body: JSON.stringify({ ref: "main", inputs: { dry: "false" } }),
    });
    // GitHub answers 204 on success; anything else fails the invocation so it shows in the logs.
    if (res.status !== 204) {
      throw new Error(`workflow dispatch failed: ${res.status} ${await res.text()}`);
    }
  },
};
