<h1 align="center">Studio Romana Baiocco</h1>

<p align="center">
  <img src="https://img.shields.io/badge/status-live-2E7D32?style=flat-square" alt="Status: live">
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16">
  <img src="https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/Three.js-R3F-000000?style=flat-square&logo=threedotjs&logoColor=white" alt="Three.js with React Three Fiber">
  <img src="https://img.shields.io/badge/deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Deployed on Vercel">
</p>

<p align="center">
  <b>Production website</b> for a labour-consulting firm in Matera, Italy · Live since February 2026
</p>

<p align="center">
  <a href="https://www.studioromanabaiocco.it"><img src="https://img.shields.io/badge/%F0%9F%8C%90%20Website-studioromanabaiocco.it-002384?style=for-the-badge" alt="Visit the website"></a>
  <a href="#highlights"><img src="https://img.shields.io/badge/%E2%9C%A8%20Highlights-What's%20inside-E4572E?style=for-the-badge" alt="Highlights"></a>
</p>

<p align="center">
  <a href="https://www.studioromanabaiocco.it"><img src="docs/images/home.webp" alt="Studio Romana Baiocco homepage" width="900"></a>
</p>

**Studio Romana Baiocco** is a labour-consulting firm in Matera, Italy, working on payroll, HR administration and employment law. I designed, built and maintain its website as a real client project. My work covers the UI, the front end, the contact back end, analytics with consent, and deployment.

## Highlights

- **Hardened contact form.** A Next.js route handler validates every field, HTML-escapes user input before building the notification email, rate-limits requests per IP and filters bots with a honeypot field. Emails are sent through [Resend](https://resend.com), and the API key is read from environment variables.
- **Consent-first analytics.** Google Analytics 4 loads only after the visitor accepts the cookie banner. Refusing or revoking the choice deletes the `_ga` cookies, and visitors can change their mind at any time from the Privacy Policy.
- **Interactive 3D badge.** A physics-driven lanyard on the *Studio* page, built with React Three Fiber and Rapier.
- **Downloadable forms library.** 11 forms (TFR, F24, F23, tax deductions, attendance sheet…) grouped by category, each with an in-page PDF preview.
- **Local SEO and quick contact.** Every page has its own title, description and canonical URL, the sitemap and `robots.txt` are generated at build time, and a WhatsApp Business shortcut appears on every page.

## Tech stack

| Area | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) + per-page CSS |
| 3D & motion | [Three.js](https://threejs.org/), [React Three Fiber](https://r3f.docs.pmnd.rs/), [Rapier](https://rapier.rs/), [Motion](https://motion.dev/), [dotLottie](https://lottiefiles.com/) |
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
├── layout.tsx                 # Root layout: shared metadata, splash screen, cookie consent
├── page.tsx                   # Home
├── studio/                    # About page
├── servizi/                   # consulenza / paghe / amministrazione
├── modulistica/               # Forms library
├── contatti/                  # Contact form
├── privacy/                   # Privacy & cookie policy
├── api/contatti/route.ts      # Contact endpoint: validation, escaping, rate limit, Resend
├── robots.ts                  # /robots.txt
├── sitemap.ts                 # /sitemap.xml, regenerated on every build
└── components/
    ├── CookieConsent/         # Consent banner, loads GA4 only after opt-in
    ├── SplashScreen/          # Intro animation
    ├── lanyard/               # 3D physics badge (R3F + Rapier)
    ├── TiltedCard/            # Home service cards with Lottie animations
    ├── WobbleCard/            # About page cards
    └── LogoLoop/              # Scrolling text marquee
public/
├── img/                       # Images and logos
├── lanyard/                   # 3D model and textures
└── moduli/                    # Downloadable forms (PDF / XLSX)
docs/images/                   # README screenshot
```

Each route folder has its own `layout.tsx` that sets the page title, description and canonical URL, because the pages themselves are client components.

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
