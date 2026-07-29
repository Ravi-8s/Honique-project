# HONIQUE FARMS — Product Requirements

## Problem Statement (verbatim)
Create a premium, modern, world-class e-commerce website for a natural honey brand called
**HONIQUE FARMS** with tagline **"Hive to Home"**. Luxury D2C aesthetic (Aesop / La Colombe /
Graza tier). Sophisticated palette (Raw Honey, Beeswax, Cream, Walnut, Forest Green, Charcoal).
Editorial serif + refined sans. Subtle bee & honeycomb motifs (no cartoon mascots). Full page
set: Home, Shop, Product Detail, About, Contact, Cart, Checkout, Customer Account.

## User Choices (from clarifying question)
- Scope: Frontend-only showcase **AND** full-stack with MongoDB product catalog
- Auth: JWT-based email/password (real, functional)
- Product imagery: Curated premium stock photos (user may replace later)
- Bee animations: **subtle** (honeycomb bg, gentle hover, no cursor-follow)
- Pages: **all** built in first pass

## Architecture
- **Backend:** FastAPI + Motor (MongoDB). `/api` prefixed routes. httpOnly-cookie JWT auth
  (SameSite=None Secure) with bcrypt hashing. Startup seeds admin, test customer, and 6 products.
- **Frontend:** React 19 + React Router 7 + Tailwind + shadcn/ui. `AuthContext` + `CartContext`.
  Fraunces (editorial serif) + Outfit (refined sans). Sonner toasts.
- **Data model:** users (email, password_hash, name, role, wishlist, addresses), products
  (slug, name, price, category, image, gallery, benefits, ingredients, nutrition, usage),
  orders, newsletter, contact_messages.

## Implemented — Feb 2026
- ✅ Home: editorial hero, marquee strip, featured collection, why-Honique grid, 5-act journey,
  split-image commitment, testimonials, FAQ accordion
- ✅ Shop: search, category chips (All/Raw/Single Origin/Reserve), sort dropdown, responsive grid
- ✅ Product Detail: gallery + thumbnails, sticky purchase panel, qty stepper, wishlist button,
  Benefits/Ingredients/Nutrition/Usage tabs, guest reviews, related products
- ✅ About: full-bleed hero image, values list, founder quote block
- ✅ Contact: form (posts to /api/contact), farm office card, FAQ
- ✅ Cart: line items, qty controls, coupon HIVE10 (10% off), free-shipping ≥ $60, summary
- ✅ Checkout: 3-step progress (Shipping → Payment → Review), places real orders when logged in
- ✅ Auth: Login, Register, Account (Dashboard/Orders/Addresses/Wishlist/Profile), Sign out
- ✅ Newsletter subscribe (footer)
- ✅ Subtle bee icon + honeycomb pattern + honey drip micro-animations
- ✅ 20 backend pytest cases passing (products, auth, orders w/ coupon, wishlist, addresses,
  profile, newsletter, contact)

## Test Credentials
- Admin: `admin@honique.farm` / `Admin@Honique2026`
- Customer: `sarah@honique.farm` / `Sarah@Honique2026`
- Coupon: `HIVE10`

## Backlog / P1
- Real payment integration (Stripe) — currently checkout is preview-only
- Persist cart to backend for logged-in users (sync across devices)
- Product reviews collection + submission form (currently static)
- Password reset flow (forgot password + email)
- Order detail page (per order line items + tracking)
- Admin dashboard for managing products / inventory
- Image CDN + WebP responsive srcsets for faster loads

## P2
- Recipes / journal content section for SEO
- Gift wrap + gift card options at checkout
- Subscribe & save (repeat delivery)
- Multi-currency + region-based shipping rates
