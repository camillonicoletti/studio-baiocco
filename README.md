# Studio Romana Baiocco — Website

Production website for **Studio Romana Baiocco**, a labour-consulting firm (payroll, HR administration and employment law) in Matera, Italy.

I designed, built and maintain it as a real client project, live since February 2026. The work covers UI, front end, the contact back end, analytics/consent and deployment.

🌐 **Live:** [studioromanabaiocco.it](https://www.studioromanabaiocco.it)

---

## Highlights

- **Hardened contact form.** A Next.js route handler validates every field, HTML-escapes user input before building the notification email, rate-limits requests per IP and filters bots with a honeypot field. Emails are sent through [Resend](https://resend.com), and the API key is read from environment variables.
- **Consent-first analytics.** Google Analytics 4 loads only after the visitor accepts the cookie banner. Refusing or revoking the choice deletes the `_ga` cookies, and visitors can change their mind at any time from the Privacy Policy.
- **Interactive 3D badge.** A physics-driven lanyard on the *Studio* page, built with React Three Fiber and Rapier.
- **Downloadable forms library.** 11 forms (TFR, F24, F23, tax deductions, attendance sheet…) grouped by category, each with an in-page PDF preview.
- **Local SEO and quick contact.** Page metadata targets local search, and a WhatsApp Business shortcut appears on every page.

## Tech stack

| Area | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) + per-page CSS |
| 3D & motion | [Three.js](https://threejs.org/), [React Three Fiber](https://r3f.docs.pmnd.rs/), [Rapier](https://rapier.rs/), [Framer Motion](https://motion.dev/), [dotLottie](https://lottiefiles.com/) |
| Email | [Resend](https://resend.com/) |
| Analytics | Google Analytics 4, loaded only after consent |
| Hosting | [Vercel](https://vercel.com/), with continuous deployment from `main` |
| Domain & DNS | [Aruba](https://www.aruba.it/) |

## Pages

| Route | Content |
|---|---|
| `/` | Home: hero, services, institutional partners |
| `/studio` | About the firm, with the interactive 3D badge |
| `/servizi/consulenza` | Employment-law consulting |
| `/servizi/paghe` | Payroll processing |
| `/servizi/amministrazione` | HR administration |
| `/modulistica` | Downloadable forms with preview |
| `/contatti` | Contact form and map |
| `/privacy` | Privacy & cookie policy (GDPR), with cookie preferences |

## Project structure

```
app/
├── layout.tsx                 # Root layout: metadata, splash screen, cookie consent
├── page.tsx                   # Home
├── studio/                    # About page
├── servizi/                   # consulenza / paghe / amministrazione
├── modulistica/               # Forms library
├── contatti/                  # Contact form
├── privacy/                   # Privacy & cookie policy
├── api/contatti/route.ts      # Contact endpoint: validation, escaping, rate limit, Resend
└── components/
    ├── CookieConsent/         # Consent banner, loads GA4 only after opt-in
    ├── SplashScreen/          # Intro animation
    ├── lanyard/               # 3D physics badge (R3F + Rapier)
    └── …                      # TiltedCard, WobbleCard, LogoLoop
components/ui/                 # Shared UI primitives (shadcn/ui)
lib/utils.ts                   # Class-name helper
public/
├── img/                       # Images and logos
├── lanyard/                   # 3D model and textures
├── lottie/                    # Lottie animations
└── moduli/                    # Downloadable forms (PDF / XLSX)
```

## Running locally

Requires **Node.js 20.9** or later.

```bash
git clone https://github.com/camillonicoletti/studio-baiocco.git
cd studio-baiocco
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

The contact form only sends email if `RESEND_API_KEY` is set (see below). Without it, the endpoint replies with a clear error.

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

## Environment variables

| Name | Used by | Where to set it |
|---|---|---|
| `RESEND_API_KEY` | `app/api/contatti/route.ts` | `.env.local` for local work; Vercel → Settings → Environment Variables in production |

`.env*` files are git-ignored, so no secrets are stored in the repository.

## Deployment

Every push to `main` is deployed by Vercel. The domain is registered at Aruba, and its DNS records point to Vercel. The *Area Clienti* button links to the firm's separate HR portal.

---

Designed and developed by **Camillo Nicoletti** · [LinkedIn](https://www.linkedin.com/in/camillonicoletti)

Brand, texts and images © Studio Romana Baiocco. All rights reserved.
