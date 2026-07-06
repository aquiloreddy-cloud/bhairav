# Bhairava Kula

A faith-based spiritual, cultural, and lifestyle **compatibility platform** for dharmic marriage, conscious conception, and raising fearless children within the **Bhairava and Shakta traditions**.

This repository contains the complete **static marketing + demonstration website** — hand-written HTML, CSS, and vanilla JavaScript, with no build step. It is ready to deploy to GitHub Pages.

> ⚠️ **This is a front-end demonstration.** Profiles, forms, search, and booking are illustrative and do not store or transmit data. See *Going to production* below.

---

## What's inside

```
.
├── index.html              # Homepage
├── 404.html                # Not-found page
├── .nojekyll               # Serve files as-is on GitHub Pages
├── css/
│   └── style.css           # Full design system (ash-black / maroon / gold / cream)
├── js/
│   └── main.js             # Header + footer injection, mobile nav, FAQ, demo forms
├── pages/
│   ├── about.html
│   ├── how-it-works.html   # "The Path"
│   ├── compatibility.html
│   ├── profiles.html       # Sample sadhaka profiles + filters
│   ├── resources.html      # Garbhadhana & Garbha Sanskara
│   ├── guidance.html       # Guru / Acharya guidance
│   ├── events.html         # Sadhana & Satsang calendar
│   ├── membership.html
│   ├── safety.html
│   ├── faqs.html
│   ├── contact.html
│   ├── register.html       # Create-a-profile onboarding form
│   └── legal.html          # Disclaimers & policies
└── .github/workflows/
    └── deploy.yml          # GitHub Pages deployment
```

The site header and footer are injected by `js/main.js`, so navigation lives in **one place** — edit the `nav` array there to change links across every page.

---

## Run locally

No build tools needed. Either open `index.html` directly, or serve it (recommended, so relative paths behave):

```bash
# Python 3
python -m http.server 8000
# then visit http://localhost:8000
```

---

## Deploy to GitHub Pages

### Option A — GitHub Actions (included, recommended)

1. Create a new GitHub repository and push this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Bhairava Kula site"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. In the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) runs on every push to `main` and publishes the site. Your URL will be `https://<you>.github.io/<repo>/`.

### Option B — Branch deploy (no Actions)

**Settings → Pages → Source → Deploy from a branch →** `main` / `/ (root)`. Because `.nojekyll` is present, all files are served as-is.

> The site uses **relative links** throughout, so it works correctly whether served from a user root (`you.github.io`) or a project subpath (`you.github.io/repo/`).

---

## Design system

Colours and type are defined as CSS variables at the top of `css/style.css`:

- **Ash-black** `#1F1B1A` — headers, hero, dark bands
- **Maroon** `#5A121C` — primary brand, headings
- **Gold** `#B8892B` / bright `#D8A83E` — accents, CTAs on dark
- **Saffron** `#C6621E` — eyebrows, highlights
- **Cream** `#F2E9D6` — page background
- Fonts: **Cormorant Garamond** (headings), **Inter** (body), via Google Fonts

Motifs are kept subtle and reverent (trishula, flame/dhuni, Om watermark) — fierce but never a dating-app look.

---

## Going to production

This front end is intentionally decoupled from any backend. To make it a real platform, add:

1. **Backend & database** — e.g. Next.js/NestJS or Django + PostgreSQL. See the accompanying build-plan document for a full schema and tech-stack recommendation.
2. **Auth** — email/phone OTP; roles for sadhaka, family, acharya, counsellor, organiser, admin.
3. **Profile verification queue** — route `register.html` submissions into manual admin approval.
4. **Real forms** — wire `contact.html` and `register.html` to a backend or a service like Formspree.
5. **Search & compatibility** — implement the weighted reflection scoring server-side.
6. **Messaging, bookings, payments** — secure chat, Acharya consultations, subscriptions (Razorpay/Stripe).
7. **Legal & cultural review** — have a lawyer review all policies, and respected Bhairava-tradition Acharyas review all spiritual content, **before launch**.

---

## Disclaimers

Bhairava Kula is a cultural and spiritual compatibility platform. It does **not** provide medical, fertility, pregnancy, or mental-health services, and makes **no guarantee** of marriage or spiritual outcome. Tantric and initiatory (diksha) sadhana should be undertaken only under a qualified, living guru. Consult qualified professionals for all health-related matters.

*Om Kaal Bhairavaya Namah.*
