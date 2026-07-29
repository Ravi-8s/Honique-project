# Honique Farms — PRD

## Original Problem Statement
Build a premium, production-quality frontend for **Honique Farms** — an artisanal honey and farm-products brand. Soft pastel aesthetic, elegant serif + sans typography, Framer Motion animations, Lenis smooth scroll, kinetic hero with masked line-by-line reveal, editorial marquee, numbered manifesto chapters, real product photography with clipped frames, boutique/luxury feel.

## User Choices (locked)
- Stack: **React (CRA) + Tailwind CSS** (Vite requested; using our default React stack per environment)
- Data: **Mock data only** (no backend)
- Checkout: **UI-only mock**
- Newsletter: **UI-only**
- Fonts: Designer choice → **Cormorant Garamond (display serif) + Outfit (body sans)**

## Architecture
- Frontend: `/app/frontend` — React 19, react-router-dom v7, framer-motion, lenis, react-fast-marquee, sonner, lucide-react, shadcn/ui components
- State: React Context (`CartContext`) with `localStorage` persistence
- Motion: Framer Motion for reveals + micro-interactions; Lenis for smooth momentum scroll; parallax via `useScroll` / `useTransform`
- No backend used

## Design System (Theme: "The Sculpted Nectar")
- Palette: cream `#FAF9F6`, parchment `#F3F0E6`, sage `#E3E7D3`, blush `#F5E6E8`, ink `#1A1C19`, amber `#C59B27`
- Fonts: Cormorant Garamond (headings, italic tension), Outfit (body)
- Spacing: 2-3x generous whitespace, asymmetric editorial grids
- Signature moments: masked line-by-line hero reveal, hand-drawn amber underline, editorial marquee, numbered manifesto chapters (I/II/III/IV), clipped pill product frames, glassmorphic cart drawer, grain overlay, parallax on hero + brand-story + process imagery

## Implemented (2026-07-29)
- Sticky Navbar (transparent → glass on scroll), mobile menu, cart trigger with count badge
- Kinetic Hero: staggered masked reveal, ambient blobs, parallax hero image, animated underline stroke
- Editorial Marquee (react-fast-marquee, italic serif)
- Brand Story with parallax portrait + stats
- Featured (4 products) with hover lift and quick-add
- Manifesto: 3 numbered chapters, giant background numerals, alternating alignment
- Process: sticky-image, 4 numbered steps
- Testimonials: staggered offset grid, oversized quote glyph
- Newsletter: floating-label single field with arrow submit
- Full Shop page: sidebar filters (category as serif menu, price slider), sort Select (shadcn), 8 products, deep-linkable `?cat=X`
- Product Detail: gallery thumbs, tasting notes, qty stepper, add-to-cart, related grid, sticky info column
- Cart Drawer: glassmorphic right-slide, qty controls, remove, subtotal, mock checkout CTA
- Checkout: multi-fieldset form, order summary, mock place-order flow, confirmation screen
- About / Our Farm / Contact pages with distinct hero + shared sections
- Page transitions via AnimatePresence
- Sonner toasts, semantic HTML, `prefers-reduced-motion` respected

## What's Verified (testing_agent iteration_1 — 100% frontend)
- All routes, nav, cart flow, filters, sort, deep link, product detail, checkout mock, contact form, newsletter — pass
- No console errors

## Backlog / Next
- P1: Optional wishlist, real product photography for Comb + Wellness variants
- P1: Real backend (Mongo) to persist products + orders when the brand goes live
- P2: Add Stripe checkout when ready to sell
- P2: Managed Resend newsletter with quarterly template
- P2: CMS/admin panel for seasonal jars
- P2: Blog / "Letters from the meadow"

## Test Credentials
N/A — no authentication implemented.
