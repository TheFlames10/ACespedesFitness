# Meridian Coaching - Next.js Website

A complete, production-ready fitness coaching website built with Next.js 14, Tailwind CSS, and Framer Motion.

## Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Contact Form**: Formspree
- **Booking**: Calendly Inline Embed
- **Deployment**: Vercel

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Configuration

### Formspree (Contact Form)
Replace the placeholder endpoint in `components/ContactForm.tsx`:
```ts
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID'
```
Create a free account at [formspree.io](https://formspree.io) to get your form ID.

### Calendly (Booking Embed)
Replace the placeholder URL in `app/contact/page.tsx`:
```ts
<CalendlyEmbed url="https://calendly.com/YOUR_HANDLE/30min" />
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home - Hero, intro, services preview, testimonials |
| `/about` | About - Story, philosophy, credentials |
| `/services` | Services - Pricing cards, add-ons, FAQ |
| `/testimonials` | Testimonials - Full masonry grid |
| `/contact` | Contact - Form + Calendly embed |

## Deploy to Vercel

```bash
npx vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com).
