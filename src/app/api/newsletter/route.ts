import { getCloudflareContext } from "@opennextjs/cloudflare";

// The part of the D1 binding this route uses (wrangler.jsonc: NEWSLETTER_DB),
// so the project needn't depend on @cloudflare/workers-types for one type.
interface NewsletterDB {
  prepare(query: string): { bind(...values: unknown[]): { run(): Promise<unknown> } };
}

declare global {
  interface CloudflareEnv {
    NEWSLETTER_DB: NewsletterDB;
  }
}

// Same rule as the form: one @, a dot in the domain, no spaces.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Stores a footer newsletter sign-up (components/newsletter/NewsletterSignup)
// in the odg-newsletter D1 database. Answers 200 only once the row is saved,
// so the form never thanks a visitor whose address was lost. Signing up
// twice is fine: the first row, with its consent time, stays.
export async function POST(request: Request) {
  // Only the site's own form may post here.
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return Response.json({ error: "origin" }, { status: 403 });
  }

  let body: { email?: unknown; consent?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "body" }, { status: 400 });
  }
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (email.length > 254 || !EMAIL.test(email)) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  if (body.consent !== true) {
    return Response.json({ error: "consent" }, { status: 400 });
  }

  const { env } = await getCloudflareContext({ async: true });
  await env.NEWSLETTER_DB.prepare(
    "INSERT OR IGNORE INTO subscribers (email, consent_at) VALUES (?, ?)",
  )
    .bind(email, new Date().toISOString())
    .run();
  return Response.json({ ok: true });
}
