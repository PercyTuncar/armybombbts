# ArmyBombBTS — Landing

This repository implements the ArmyBombBTS landing pages as specified in `prd.md`.

Quick start:

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run start
```

Environment variables (create `.env.local`):

- `NEXT_PUBLIC_WHATSAPP_NUMBER`
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_TERMS_URL`
- `NEXT_PUBLIC_USE_EDGE` (set to `true` for Edge/Cloudflare Pages production builds)

Deploy to Cloudflare Pages (summary):

1. Set `NEXT_PUBLIC_USE_EDGE=true` in your Pages environment variables to enable Edge output.
2. Configure your Pages build command to `npm run build` and publish directory as `.vercel/output/static` (per `wrangler.toml`).
3. Ensure `wrangler.toml` is present at repository root (already included).
4. Add environment variables in Pages (WhatsApp number, SITE_URL, TERMS_URL).

Note: For full Edge runtime compatibility use Next.js canary/15 where available. Local dev uses a compatible configuration that enables Edge only when `NEXT_PUBLIC_USE_EDGE` is set.
