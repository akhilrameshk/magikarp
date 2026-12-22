# Magikarp website - Next.js + MUI + MongoDB

Public site (Home, About Us, Vision, Services, Contact Us), enquiry form saved to MongoDB,
email notification, WhatsApp button, AI chatbot (Claude API, server side) and a secure admin panel.

## 1. Setup
```bash
npm install
cp .env.example .env.local     # fill in the values
npm run create-admin           # creates the admin user from ADMIN_EMAIL / ADMIN_PASSWORD
npm run dev                    # http://localhost:3000   (admin: /admin/login)
```
After creating the admin, delete `ADMIN_PASSWORD` from `.env.local`.

## 2. Important before going live
- Replace every `[YOUR ...]` placeholder (email, phone, address, WhatsApp number) in `.env.local` or Admin > Settings.
- Set a long random `JWT_SECRET` (`openssl rand -base64 48`). Use MongoDB Atlas (or a MongoDB with auth) in production.
- Add SMTP details so enquiry emails and replies work. Without SMTP the enquiry is still saved.
- `ANTHROPIC_API_KEY` stays on the server only. Without it the chatbot politely says it is offline.
- Serve over HTTPS (cookies are `Secure` in production). Rate limiting is in-memory (fine for one server).

## 3. Where things are
- `src/lib/content.js` - phases, services, values (edit text here)
- `src/lib/siteConfig.js` - brand, nav links, defaults
- `src/theme/theme.js` - colours, typography (logo gradient + sky-blue hero)
- `src/components/common` - reusable pieces (Section, PageHero, FeatureCard, PhaseCard, GradientButton, CTABand, Logo)
- `src/components/pages` - the 5 page layouts; `src/app/(site)` - routes
- `src/app/admin` - admin panel; `src/app/api` - API routes; `src/models` - MongoDB models
- Logo files: `public/logo.png`, `public/logo-mark.png`; favicon / app icons: `src/app/favicon.ico`, `icon.png`, `apple-icon.png`, `public/icon-192.png`, `icon-512.png`

## 4. Notes
- "Magikarp" is also a Pokémon name - consider a trademark check before launch.
- Phases 5 (Living) and 6 (Tipler Sphere) are labelled research/theory only on purpose.
- ISO/ASTM 52920 is described as "aligned", not certified.
