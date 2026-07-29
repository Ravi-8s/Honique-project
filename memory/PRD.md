# Honique Farms — Product Requirements

## Original Problem
Redesign Honique Farms as a timeless, editorial luxury flagship (single-page). Less-is-more, calm, confident, elegant, natural, premium, authentic, timeless. Reference image = design direction only, do not copy. Awwwards site-of-the-day quality: kinetic hero (masked line reveal), real product photography, numbered manifesto chapters, one slow editorial marquee, framer-motion micro-interactions, Lenis smooth scroll, subtle parallax.

## User Choices (confirmed 2026-07-29)
- Cart: state with qty +/- and remove; persisted to MongoDB
- Newsletter: emails stored in MongoDB
- Product images: placeholder honey imagery (customer will provide later)
- Single premium homepage with anchor scrolling — no multi-page

## Personas
- Discerning food-conscious buyer looking for authentic small-batch honey
- Gift-buyer valuing premium presentation
- Beekeeping / ethics-driven consumer

## Core Requirements
- Sticky editorial nav (Honique Farms / Hive to Home / EST. 2024 + Shop / Our Story / Contact + Search / Account / Bag)
- Hero: 70-75% viewport, masked line reveal, single premium product visual, primary + secondary CTA, trust badges card
- Two featured products immediately after hero
- Why Honique (3 pillars), Editorial marquee, Hive to Home (6-step timeline with parallax honeycomb), Purity Promise, Our Story (numbered chapters), Testimonials, FAQ (shadcn Accordion), Newsletter, Footer
- Cart drawer (Radix Sheet) with qty controls, subtotal, backend session persistence
- Framer-motion scroll reveals, Lenis smooth scroll, subtle parallax, one signature bee animation
- No fictional claims (Family Apiary, 40°C, Cold Pressed, MGO, etc.)

## What's Implemented (2026-07-29)
- FastAPI backend with /api/products, /api/cart, /api/cart/{sid}, /api/newsletter, /api/contact
- React homepage with 11 sections + cart drawer + toast
- Framer-motion micro-interactions + line-mask hero reveal
- Lenis smooth momentum scroll
- Parallax honeycomb in Hive to Home
- Editorial marquee
- Testing: 100% backend + 100% frontend pass (iteration_1)

## Prioritized Backlog
### P1
- Wire FeaturedProducts to /api/products instead of hardcoded (DRY)
- Server-side price validation on POST /api/cart
- Real product photography swap-in (customer to provide)

### P2
- Multi-page routes (Shop grid, Our Story long-form, Contact form page)
- Stripe checkout integration
- Product detail pages
- Admin view of newsletter list

## Design Guidelines
- Fonts: Cormorant Garamond (headings, italic accents in gold) + Outfit (body)
- Palette: cream #F5EDDF / #EFE6D5, ink #1A1A1A, gold #C5A059
- No decorative gradients, no dark bg, generous py-24 to py-32 spacing
- Sharp-edged product cards, pill CTAs, elegant nav underline
