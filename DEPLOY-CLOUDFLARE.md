# Deploying to Cloudflare Pages

This guide walks you through putting **DK Plastering and Finishers** on
Cloudflare Pages with automatic deploys whenever you push to GitHub.

**What you'll do:**

1. Connect the GitHub repo to Cloudflare (one time).
2. Paste two Cloudflare nameservers into your GoDaddy domain settings.
3. Add the Inbox API key as a secret in the Cloudflare dashboard (one time).

No API keys need to be pasted in chat — the Inbox key is entered directly in
the Cloudflare dashboard.

## What this repo already contains

- **`wrangler.toml`** – tells Cloudflare Pages how to build and where the
  static output lives (`dist/client`).
- **`functions/api/contact/[formName].ts`** – a Cloudflare Pages Function that
  receives the quote request form at `/api/contact/quote-request` and
  forwards it to your GoDaddy Inbox, exactly like the old server did.
- **`public/_redirects`** – makes every page of the single-page app work (URLs
  like `/gallery` or `/contact` are served by `index.html`).
- **`public/_headers`** – cache and security headers for the site.
- **`env.example`** – documents the two secrets the contact function needs.

## Step 1 – Connect the repo in Cloudflare

1. Log in to <https://pages.cloudflare.com> (same Cloudflare account as your
   domain).
2. Click **Create project** → **Connect to Git**.
3. Choose the GitHub account that owns `bratwinjones/DK-plastering-and-finishers`
   and select the repository.
4. Cloudflare reads `wrangler.toml` and sets the build automatically:
   - **Build command:** `npm run build`
   - **Output directory:** `dist/client`
5. Click **Begin deployment** and wait for it to finish. The site is now live
   on a `*.pages.dev` address (you'll see it at the end of the deploy).

From now on, **every push to the `arena/6e4fc5b6-dk-plastering-and-finishers`
branch triggers a new automatic deployment.**

## Step 2 – Point the domain at Cloudflare

1. In the Cloudflare dashboard, open the project and go to **Custom domains**.
2. Type `dkplasteringandfinishers.co.za` and click **Add**.
3. Cloudflare will show two nameservers, something like:
   - `albert.ns.cloudflare.com`
   - `diana.ns.cloudflare.com`
4. Log in to your **GoDaddy** account, open the domain
   `dkplasteringandfinishers.co.za`.
5. Go to **DNS → Nameservers → Change** and replace GoDaddy's nameservers with
   the two Cloudflare ones from step 3. Save.
6. Wait a few minutes to a few hours (DNS propagation), then back in
   Cloudflare click **Recheck** until the status turns **Active**. The domain
   now serves the site.

## Step 3 – Add the Inbox API key (one time)

Without this, the quote form will show a "not configured" error.

1. In your GoDaddy Inbox (Reamaze) settings, find the **API key** for the
   inbox (brand ID `b6afce6e-d7fd-47dd-8673-0cf00d04f9dc`).
2. In the Cloudflare Pages project: **Settings → Variables → Production
   Secrets → Add secret** and add:
   - `GODADDY_INBOX_API_KEY` → your Inbox API key
   - `GODADDY_INBOX_HOST` → `reamaze.godaddy.com`
3. Click **Save** (or **Deploy** if prompted) and the function picks them up.

You can verify at any time with `GET /api/contact/quote-request` — it returns
`{ "form": "quote-request", "configured": true }` once both secrets are set.

## Troubleshooting

- **Deploy failed on build:** make sure the branch you push to is the one
  Cloudflare is connected to, and that `npm run build` succeeds locally.
- **Site loads but form says "not configured":** the secrets in Step 3 are
  missing or were added under the wrong environment (make sure you added them
  to **Production** and clicked Save/Deploy).
- **Domain not resolving after nameserver change:** wait for DNS propagation
  (up to ~24 h, usually a few minutes); use the **Recheck** button in
  Cloudflare, or check `nslookup dkplasteringandfinishers.co.za`.
