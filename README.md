# UZ.ai — AI Automation Engineer Portfolio

A futuristic, conversion-focused portfolio built for **Muhammad Usman Zaheer**, positioned as an AI Automation Engineer / AI Agent Developer. Built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm run start
```

## Deploy

Push to GitHub and import into Vercel — zero config needed.

## What's included

- Sticky navbar with scroll progress line and mobile menu
- Hero with typing role animation and an animated SVG workflow node-graph (signature element)
- Animated stats counters
- About section
- Infinite tech-stack marquee
- Services grid (glassmorphism cards)
- Projects styled as startup case studies (problem -> solution -> workflow -> ROI)
- Workflow showcase - the animated pipeline section (Lead -> Apollo -> AI -> CRM -> Email, etc.)
- Why choose me feature grid
- Case studies with implementation + results
- Pricing tiers (Starter / Growth / Enterprise)
- Testimonials
- FAQ accordion
- Floating WhatsApp AI widget with typing animation and suggested replies
- Contact section + footer
- Cursor glow, magnetic buttons, scroll reveals, floating cards, and prefers-reduced-motion support throughout

## Editing content

All copy and data lives in `src/data/` (`services.ts`, `projects.ts`, `nav.ts`) and directly inside a few section components (`Testimonials.tsx`, `CaseStudies.tsx`, `Pricing.tsx`, `FAQ.tsx`, `Contact.tsx`). Swap in real project details, testimonials, and contact links (WhatsApp number, LinkedIn, Calendly) before shipping.

## Design tokens

Colors and fonts are defined in `src/app/globals.css`:

| Token | Value |
|---|---|
| Background | #02031E |
| Primary | #03045E |
| Secondary | #0077B6 |
| Accent | #CAF0F8 |
| Display font | Outfit |
| Body font | Inter |

## Notes

- Fonts are loaded via a standard Google Fonts `<link>` in `src/app/layout.tsx` (not `next/font`) - this works normally once deployed; it was necessary to avoid a network restriction in the sandbox that built this project.
- Replace the placeholder WhatsApp number, LinkedIn URL, Calendly link, and email in `src/components/contact/Contact.tsx`.
- `lucide-react` no longer ships brand/social icons (like LinkedIn) as of the installed major version - the LinkedIn icon in Contact.tsx is a small inline SVG instead.
