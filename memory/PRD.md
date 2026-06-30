# PAWMINO — Product Requirements Document

**Domain:** pawmino.in
**Type:** Premium frontend-only brand showcase / marketing site (NOT ecommerce)
**Purpose:** Build trust, establish Pawmino as a premium pet brand, showcase products, improve SEO, and drive traffic to Amazon & Flipkart listings.

## Original Problem Statement
World-class premium responsive website for pet accessories brand PAWMINO. Inspired by Apple, Nothing, Dyson, Heads Up For Tails. No ecommerce — only "Buy on Amazon / Buy on Flipkart" CTAs. Logo + colour palette extracted from attached brand asset.

## Architecture
- **Stack:** React 19 + React Router 7 + Tailwind CSS + Shadcn UI (Accordion, Sonner toast) + lucide-react icons
- **Backend:** None (frontend-only per user choice)
- **Hosting:** Vercel-ready / Emergent preview
- **Fonts:** Outfit (headings) + DM Sans (body) via Google Fonts
- **Routing:** `/`, `/products`, `/products/:slug`, `/about`, `/why-pawmino`, `/faqs`, `/contact`, `/blog`, `/blog/:slug`

## Brand
- Primary: Deep Forest Green `#1F3D2F`
- Secondary: Warm Orange `#E07A3C`
- Background: Warm White `#FAF5EC`
- Accent: Soft Beige `#E8DFCB`
- Logo: hosted on Emergent CDN, used as-is (not redesigned)

## Core Requirements (Static)
- Premium minimal aesthetic — Apple/Nothing/Dyson/HUFT inspired
- No prices, no cart, no checkout
- Drive marketplace traffic via branded Amazon + Flipkart buttons
- Fully responsive (desktop / laptop / tablet / mobile)
- SEO optimised (meta tags, OG tags, JSON-LD schema, semantic HTML)

## Personas
- **Premium pet parent (primary):** urban, design-conscious, willing to pay for quality, shops on Amazon/Flipkart
- **Gift buyer:** looking for a thoughtful pet gift, needs visible trust signals
- **Researcher:** reads blog content, FAQs, reviews before buying

## What's Been Implemented (2025-12)
- ✅ Sticky responsive header (desktop nav + mobile hamburger) with glassmorphism on scroll
- ✅ Hero with headline, sub, 3 CTAs (Explore Products + Amazon + Flipkart) and lifestyle imagery
- ✅ Why Pawmino — 5 feature cards
- ✅ Shop by Category — Pet Grooming + Pet Toys cards
- ✅ Featured Products — 3 product cards with elegant paw-print placeholder frames
- ✅ Individual Product detail pages (Steam Brush, Slicker Brush, Interactive Rolling Ball) — gallery placeholder + zoom toggle, benefits, features, how-to-use, suitable-for, product-specific FAQ accordion, Amazon/Flipkart CTAs
- ✅ About page with brand story copy + 3 promise cards
- ✅ Why Pawmino dedicated page
- ✅ FAQ accordion page (8 questions)
- ✅ Contact page — form (mailto), social links, Maps placeholder, email card (pets.pawmino@gmail.com)
- ✅ Blog list (6 SEO articles) + individual blog post pages with related reads
- ✅ Available On marketplace badges (Amazon, Flipkart live; Blinkit, Swiggy Instamart "Coming Soon")
- ✅ Customer review cards (4 placeholder reviews)
- ✅ Dark green premium footer with logo, links, policies, socials
- ✅ SEO — meta description, OG tags, Twitter cards, JSON-LD Organization schema, canonical, alt tags
- ✅ Toaster (sonner) for contact form feedback
- ✅ All interactive elements have `data-testid` attributes

## Backlog / Next Action Items (P0 → P2)
- **P0:** Replace `#` placeholders in `/app/frontend/src/data/site.js` (`MARKETPLACES.amazon`, `MARKETPLACES.flipkart`) with real product listing URLs once available.
- **P0:** Replace placeholder product images (paw-print frames) with real product shots once shoot is complete. Add to `PRODUCTS[i].image` and gallery thumbs in `ProductDetail.jsx`.
- **P1:** Replace placeholder social handles in `BRAND.social` (`site.js`) and WhatsApp phone number once finalised.
- **P1:** Real Google Maps embed in Contact page (currently a styled placeholder).
- **P1:** Newsletter signup capture (requires lightweight backend or a third-party form like ConvertKit/Mailerlite).
- **P2:** Dark mode toggle (theme variables already structured for it).
- **P2:** sitemap.xml and robots.txt for SEO.
- **P2:** Animated page transitions with framer-motion (currently CSS-only fade-in-up).
- **P2:** CMS-style backend for blog posts and reviews if Pawmino wants non-technical editing.
- **P2:** "Where to find us at" instagram feed embed for social proof.
