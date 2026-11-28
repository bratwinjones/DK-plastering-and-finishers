/**
 * Cloudflare Pages Function — POST /api/contact
 *
 * Receives the site's quote-request form and forwards it to the business
 * owner's inbox via Cloudflare Email Sending (REST API).
 *
 * Required Pages environment variables (Settings → Environment variables):
 *   CF_ACCOUNT_ID  — Cloudflare account ID
 *   CF_API_TOKEN   — API token with Email Sending permission
 *   MAIL_TO        — recipient address (must be verified in Email Routing)
 *   MAIL_FROM      — sender address on a domain onboarded to Email Sending
 */

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  serviceType?: unknown;
  propertyType?: unknown;
  message?: unknown;
  _gotcha?: unknown;
}

interface PagesFunctionContext {
  request: Request;
  env: Record<string, string | undefined>;
}

// ── Simple per-IP rate limit (best effort; resets if the isolate recycles) ──
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60_000;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  // Drop expired buckets as we go — no background timer needed.
  for (const [key, bucket] of rateBuckets) {
    if (bucket.resetAt <= now) rateBuckets.delete(key);
  }
  const bucket = rateBuckets.get(ip);
  if (!bucket) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (now >= bucket.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  bucket.count++;
  return bucket.count > RATE_LIMIT;
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function clean(value: unknown, max: number): string {
  return String(value ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, max);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const UNAVAILABLE =
  "We couldn't send your request right now — please call or email us directly.";

export async function onRequestPost(context: PagesFunctionContext): Promise<Response> {
  const { request, env } = context;

  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  if (isRateLimited(ip)) {
    return json(
      { success: false, error: 'Too many requests — please wait a minute and try again.' },
      429
    );
  }

  let data: ContactPayload;
  try {
    data = (await request.json()) as ContactPayload;
  } catch {
    return json({ success: false, error: 'Invalid request.' }, 400);
  }

  // Honeypot: real users never fill this field. Pretend success so bots learn nothing.
  if (clean(data._gotcha, 10) !== '') {
    return json({ success: true });
  }

  const name = clean(data.name, 200);
  const email = clean(data.email, 320);
  const phone = clean(data.phone, 50);
  const serviceType = clean(data.serviceType, 120);
  const propertyType = clean(data.propertyType, 120);
  const message = clean(data.message, 5000);

  if (!name || !email || !serviceType || !message) {
    return json(
      { success: false, error: 'Please fill in all required fields.' },
      400
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ success: false, error: 'Please enter a valid email address.' }, 400);
  }

  const { CF_ACCOUNT_ID, CF_API_TOKEN, MAIL_TO, MAIL_FROM } = env;
  if (!CF_ACCOUNT_ID || !CF_API_TOKEN || !MAIL_TO || !MAIL_FROM) {
    console.error(
      '[contact] Missing config — need CF_ACCOUNT_ID, CF_API_TOKEN, MAIL_TO, MAIL_FROM'
    );
    return json({ success: false, error: UNAVAILABLE }, 503);
  }

  const subject = `New quote request — ${name}`;
  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : null,
    `Service required: ${serviceType}`,
    propertyType ? `Property type: ${propertyType}` : null,
    '',
    'Project details:',
    message || '(no message provided)',
  ].filter((line): line is string => line !== null);
  const text = lines.join('\n');

  const rows = [
    ['Name', name],
    ['Email', email],
    phone ? ['Phone', phone] : null,
    ['Service required', serviceType],
    propertyType ? ['Property type', propertyType] : null,
    ['Project details', message || '(no message provided)'],
  ].filter((row): row is string[] => row !== null);
  const html = [
    '<h2>New quote request</h2>',
    '<table cellpadding="6" style="border-collapse:collapse">',
    ...rows.map(
      ([label, value]) =>
        `<tr><td style="border:1px solid #ddd;font-weight:bold">${escapeHtml(
          label
        )}</td><td style="border:1px solid #ddd">${escapeHtml(value)}</td></tr>`
    ),
    '</table>',
  ].join('');

  try {
    const res = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/email/sending/send`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${CF_API_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: MAIL_TO,
          from: MAIL_FROM,
          reply_to: email,
          subject,
          text,
          html,
        }),
      }
    );

    const result = (await res.json().catch(() => ({}))) as {
      success?: boolean;
      errors?: unknown[];
    };

    if (!res.ok || result.success === false) {
      console.error('[contact] Email Sending failed:', res.status, JSON.stringify(result));
      return json({ success: false, error: UNAVAILABLE }, 502);
    }

    return json({ success: true });
  } catch (err) {
    console.error('[contact] Exception while sending:', err);
    return json({ success: false, error: UNAVAILABLE }, 502);
  }
}

export function onRequestGet(): Response {
  return json({ success: false, error: 'Method not allowed.' }, 405);
}
