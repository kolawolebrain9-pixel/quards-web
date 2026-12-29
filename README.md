# QUARDS — Building scalable and secure systems.

Standalone brand website for **QUARDS**, an independent software engineering and cybersecurity practice founded by **Brain Kolawole**.

## Features
- Architectural **4-Fold Diamond-Q Monolith** brand mark and 4 chiseled playing-card suit division emblems (`♠ ♥ ♣ ♦`)
- Interactive orbital Diamond-Q hero stage with keyboard and pointer support
- Tactile 3D-tilt obsidian-foil playing cards for all 4 disciplines (`UI/UX`, `Backend`, `Security`, `Automation`) built with React 18, Vite, and custom CSS
- Flagship **Vouch (Email Guardian v1.1.0)** showcase (Web triage, Chrome MV3 Extension, Android Share Target PWA, SSRF-hardened Link Tracer) + open-source security labs index
- 4-step security-first process, Founder spotlight, and suit-selectable project brief form
- Hardened HTTP security headers in `vercel.json` (CSP, HSTS, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`)

## Local Development
Requires Node.js `>=18.18.0`.

```bash
cp .env.example .env.local
npm install
npm run dev
```

Runs at `http://localhost:5174/`. Pass `-- --host` to expose on your local network.

## Environment Variables
See `.env.example` for all supported variables:
- `VITE_PORTFOLIO_URL` — Live URL of Brain Kolawole's personal portfolio (defaults to `https://github.com/kolawolebrain9-pixel` when unset)
- `VITE_CONTACT_ENDPOINT` — Optional Formspree or custom JSON `POST` endpoint for the contact form (defaults to FormSubmit.co when unset; if using another third-party origin, allow it in `connect-src` and `form-action` inside `vercel.json`)
