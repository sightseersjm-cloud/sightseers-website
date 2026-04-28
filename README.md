# Sight Seers Pixel-Perfect Next.js Conversion

This package preserves the uploaded HTML design as the visual source of truth and hosts it inside a Next.js project for Vercel deployment.

## Why this is pixel-perfect

The original uploaded HTML is copied directly to:

`public/site.html`

The Next.js homepage renders it full-screen without changing the CSS, layout, scripts, animations, or spacing.

## Run locally

```bash
npm install
npm run dev
```

Open:

`http://localhost:3000`

## Admin

Admin login is available at:

`/admin/login`

Default passcode:

`SightSeers2026!`

You can change it in `.env.local`:

```env
NEXT_PUBLIC_ADMIN_PASSCODE=your-new-passcode
```

## Deploy to Vercel

1. Upload this whole folder to GitHub.
2. Import the GitHub repo into Vercel.
3. Add environment variables from `.env.local.example`.
4. Click Deploy.

## Supabase backend

Run `supabase/schema.sql` in Supabase SQL Editor to create backend-ready tables for sections, media assets, and booking inquiries.

## Important note

For true visual fidelity, the live customer-facing design is served from `public/site.html`. The admin/backend structure is included around it so the site is hosting-ready without disturbing the original design.
