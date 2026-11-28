// Cloudflare Pages Function
// Handles POST /api/contact/:formName and forwards the submission to the
// GoDaddy Inbox (Reamaze) API. This is the Cloudflare replacement for the
// Express handler in src/server/api/contact/[formName]/POST.ts.
//
// Configure the following secrets in the Cloudflare dashboard
// (Pages → Settings → Variables → Production Secrets):
//
//   GODADDY_INBOX_API_KEY    – the Reamaze API key for the inbox
//   GODADDY_INBOX_HOST       – the inbox host, e.g. "reamaze.godaddy.com"
//
// No API keys are stored in the repo; they live only in Cloudflare.

export interface Env {
  GODADDY_INBOX_API_KEY?: string;
  GODADDY_INBOX_HOST?: string;
}

const FORM_CONFIG = {
  "quote-request": {
    brandId: "b6afce6e-d7fd-47dd-8673-0cf00d04f9dc",
    categoryId: 93932663,
  },
} as const;

type FormName = keyof typeof FORM_CONFIG;

function isFormName(value: string | null): value is FormName {
  return value !== null && Object.prototype.hasOwnProperty.call(FORM_CONFIG, value);
}

function json(body: Record<string, unknown>, status: number, extra?: Record<string, unknown>) {
  return new Response(JSON.stringify({ ...(extra ?? {}), ...body }), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function onRequest(context: {
  params: Promise<{ formName: string }>;
  request: Request;
  env: Env;
}): Promise<Response> {
  const { request, env } = context;
  const { formName } = await context.params;

  if (request.method === "GET") {
    if (!isFormName(formName)) {
      return json({ error: "Unknown form." }, 404);
    }
    const configured = Boolean(env.GODADDY_INBOX_API_KEY && env.GODADDY_INBOX_HOST);
    return json({ form: formName, configured }, 200);
  }

  if (request.method !== "POST") {
    return json({ error: "Method not allowed." }, 405);
  }

  if (!isFormName(formName)) {
    return json({ error: "Unknown form." }, 404);
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return json({ error: "Could not read the submitted form." }, 400);
  }

  // Honeypot: hidden field that real visitors never fill in. Check it first
  // so spam bots get a clean 200 and never reach the configured path.
  const gotcha = formData.get("_gotcha");
  if (gotcha !== null && gotcha !== undefined && gotcha !== "") {
    return json({ success: true }, 200);
  }

  if (!env.GODADDY_INBOX_API_KEY || !env.GODADDY_INBOX_HOST) {
    // Never leak which secret is missing to the client.
    console.error("Contact function misconfigured: missing Inbox API secret.");
    return json({ error: "Contact form is not configured yet. Please try again later." }, 500);
  }

  const cfg = FORM_CONFIG[formName];

  const get = (key: string): string => {
    const v = formData.get(key);
    return typeof v === "string" ? v : "";
  };

  const user = {
    email: get("user.email").trim(),
    name: get("user.name").trim(),
    locale: get("user.locale").trim(),
    visitor: { ip: get("visitor.ip") },
  };

  const message = get("conversation.message").trim();
  if (!user.email || !message) {
    return json({ error: "A valid email address and message are required." }, 400);
  }

  // Allowed list of the original GoDaddy visitor fields (anything else is
  // dropped before it reaches the Inbox API).
  const allowedVisitorKeys = new Set([
    "__gd_contact_form_title",
    "ip",
    "userAgent",
    "timezone",
    "__gd_lead_source",
  ]);

  const visitor: Record<string, unknown> = { ...user.visitor };
  for (const key of formData.keys()) {
    if (key.startsWith("visitor.") && allowedVisitorKeys.has(key.slice("visitor.".length))) {
      const v = formData.get(key);
      if (v !== null && v !== undefined) visitor[key.slice("visitor.".length)] = v;
    }
  }

  const payload = {
    brand_id: cfg.brandId,
    category_id: cfg.categoryId,
    message: escapeHtml(message),
    user,
    visitor,
    // Custom fields forwarded through as well, e.g. preferred contact method,
    // area/size of the job, etc.
    custom_fields: {
      fullName: user.name,
      ...Object.fromEntries(
        Array.from(formData.entries())
          .filter(([k]) => /^custom_fields\./.test(k))
          .map(([k, v]) => [k.replace(/^custom_fields\./, ""), v])
      ),
    },
  };

  const inboxBase = `https://${cfg.brandId}.${env.GODADDY_INBOX_HOST}`;
  const url = `${inboxBase}/api/v2/contact`;

  let upstream: Response;
  try {
    upstream = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.GODADDY_INBOX_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    console.error("Contact forwarding fetch failed:", err);
    return json({ error: "Could not send your message. Please try again." }, 502);
  }

  if (!upstream.ok) {
    const detail = await upstream.text().catch(() => "");
    console.error("GoDaddy Inbox rejected the submission:", upstream.status, detail);
    return json(
      { error: "Your message could not be delivered. Please try again or email us directly." },
      502
    );
  }

  return json({ success: true }, 200);
}
