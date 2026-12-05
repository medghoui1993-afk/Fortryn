# Fortryn.com

Marketing site for **Fortryn**, a local, no-root firewall and privacy app for Android.

Built with Next.js 16 (App Router), Tailwind CSS 4 and TypeScript. Available in English, Arabic (RTL), French and Spanish.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000. Visitors to `/` are redirected to their preferred language (`/en`, `/ar`, `/fr`, `/es`) based on the `Accept-Language` header.

## Structure

- `src/app/[lang]/` — locale-aware layout and landing page
- `src/i18n/config.ts` — supported locales and text direction
- `src/i18n/dictionaries/` — translations (`en.ts` defines the shape; other languages must match it)
- `src/proxy.ts` — locale detection and redirect
- `src/components/` — shared UI (icons, language switcher, phone mockup)

## Adding copy

Add the key to `src/i18n/dictionaries/en.ts` first. TypeScript will then flag every other language that is missing it.
