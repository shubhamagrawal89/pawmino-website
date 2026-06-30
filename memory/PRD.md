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
### Iteration 1 — MVP
- ✅ Sticky responsive header (desktop nav + mobile hamburger) with glassmorphism on scroll
- ✅ Hero with headline, sub, 3 CTAs and lifestyle imagery
- ✅ Why Pawmino — 5 feature cards
- ✅ Shop by Category — Pet Grooming + Pet Toys cards
- ✅ Featured Products — 3 product cards with elegant paw-print placeholder frames
- ✅ Individual Product detail pages — gallery placeholder + zoom, benefits, features, how-to-use, suitable-for, per-product FAQ accordion, Amazon/Flipkart CTAs
- ✅ About, Why Pawmino, FAQs, Contact (form via mailto), Blog list, Blog detail
- ✅ Available On marketplace badges + Customer review cards + Dark green premium footer
- ✅ SEO meta, OG tags, JSON-LD Organization schema, all data-testid attributes

### Iteration 3 — Content + Assets pass
- ✅ **Real product images** wired in for all 5 products (Steam Brush, Slicker Brush, Rolling Ball, Play & Groom Combo, Smart Pet Care Combo)
- ✅ **2 new products added** under new "Pet Care Combos" category (Play & Groom Combo + Smart Pet Care Combo)
- ✅ **Per-product Amazon URLs** wired (`product.amazonUrl`) — every Buy on Amazon button now goes to the actual product listing
- ✅ Hero & general CTAs point to brand search URLs (`amazon.in/s?k=pawmino`, `flipkart.com/search?q=pawmino`)
- ✅ **Real Google Maps embed** in Contact (Axis Pennmark, Bengaluru) + "Open in Maps" link
- ✅ **sitemap.xml** with 18 URLs (all routes including new combo products) + **robots.txt**
- ✅ Testing agent: 100% pass on iteration 3

### Iteration 4 — Amazon-exclusive + policies + real handles
- ✅ **Flipkart removed everywhere** (CTAs, product cards, product detail, AvailableOn, footer, meta tags, About copy) — Pawmino is now Amazon-exclusive
- ✅ **WhatsApp icon removed** from footer + contact (no WhatsApp number)
- ✅ **Real social handles**: Instagram `instagram.com/pawminoindia`, Facebook page search for "Pawmino Pet Toys & Accessories India", YouTube `@pawmino`
- ✅ **3 generic policy pages** created (/privacy, /terms, /returns) with shared PolicyLayout; footer routes via React Router
- ✅ Returns policy clearly directs customers to Amazon's return flow + manufacturer warranty support email
- ✅ AvailableOn refined to 3-card grid (Amazon live + Blinkit/Swiggy coming soon)
- ✅ Dead Flipkart code removed from `MarketplaceButton`, `AvailableOn`, `BrandMarks`
- ✅ sitemap.xml updated with policy routes (21 URLs total)
- ✅ Testing agent: 100% pass on iteration 4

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
