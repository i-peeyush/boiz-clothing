# BOIZ Clothing - Premium Streetwear E-Commerce Platform

> **Tagline**: "Find Your Tribe."  
> **Brand Personality**: Bold, Playful, Streetwear, Minimal, Social-first, Instagram & TikTok aesthetics.  
> **Target Audience**: Gen Z (18–30 years old)

BOIZ Clothing is a production-ready, high-performance fashion e-commerce website built with a modular domain-driven Express/Node.js backend and a Next.js 15 App Router storefront.

---

## 🚀 Key Features

* **Gen Z Interactive Storefront**:
  * **Cinematic Hero**: Video support, marquee tickers, floating product cards, parallax motion.
  * **Limited Drop Countdown**: Live ticking timer for limited edition drops.
  * **TikTok / Reels Carousel**: Vertical video fit checks with 1-click shop triggers.
  * **Shop the Fit**: Buy complete styled streetwear outfits with 1 click.
  * **AI Features**: AI Outfit Recommender & AI Size & Fit Advisor calculator.
  * **AR Try-On Fitting Room**: Interactive 3D body mapping canvas preview.
  * **"Join the Tribe" Rewards**: Gamified loyalty program with Bronze, Silver, Gold, Diamond tiers, referral codes, and point redemption.
  * **Product Interactivity**: 360-degree product spin viewer, zoom gallery, video tabs, customer reviews with image/video uploads, helpful votes, and wash instructions.
* **Dual Gateway Checkout**:
  * **Stripe**: Credit cards, Apple Pay/Google Pay via Stripe Elements.
  * **Razorpay**: UPI, Netbanking, Cards with HMAC signature verification.
  * Guest checkout, saved addresses, instant coupon application (`TRIBE10`), order tracking timeline.
* **Full Admin Dashboard (CMS)**:
  * Revenue & order analytics charts via Recharts.
  * Product CRUD with direct Cloudinary media uploads.
  * Order status management (Pending → Confirmed → Shipped → Delivered → Cancelled → Refunded).
  * CMS Site Settings editor: Hero titles, brand colors, logo, tagline, SEO metadata.
  * Printable HTML/PDF invoice generation and CSV exporter for orders and customers.
* **Domain-Driven Modular Backend (`backend/src/modules/`)**:
  * Clean separation into `products`, `categories`, `collections`, `orders`, `cart`, `wishlist`, `reviews`, `coupons`, `addresses`, `admin`, `upload`, `payments`, `ai`, `settings`, `users`, and `newsletter`. Each module contains its own routes, controller, service, and repository.

---

## 🛠️ Tech Stack

* **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS, Framer Motion, GSAP, Zustand, TanStack Query, Recharts, Lucide Icons, Sonner.
* **Backend**: Express.js, Node.js, Prisma ORM, TypeScript, Cloudinary, Resend.
* **Database**: PostgreSQL (Supabase / Local).
* **Authentication**: Clerk Authentication (Customer & Admin roles).
* **Payments**: Stripe & Razorpay.

---

## 📁 Repository Structure

```
boiz/
├── backend/                     # Modular Express.js API Server
│   ├── src/
│   │   ├── config/              # Prisma, env config
│   │   ├── middleware/          # Auth, error handling, rate limiting
│   │   ├── modules/             # Domain-driven modules
│   │   │   ├── products/        # routes, controller, service, repository
│   │   │   ├── categories/      # routes, controller, service, repository
│   │   │   ├── collections/     # routes, controller, service, repository
│   │   │   ├── orders/          # routes, controller, service, repository
│   │   │   ├── cart/            # routes, controller, service, repository
│   │   │   ├── wishlist/        # routes, controller, service, repository
│   │   │   ├── reviews/         # routes, controller, service, repository
│   │   │   ├── coupons/         # routes, controller, service, repository
│   │   │   ├── addresses/       # routes, controller, service, repository
│   │   │   ├── admin/           # routes, controller, service, repository
│   │   │   ├── upload/          # routes, controller, service
│   │   │   ├── payments/        # routes, controller, service (Stripe & Razorpay)
│   │   │   ├── ai/              # routes, controller, service
│   │   │   ├── settings/        # routes, controller, service
│   │   │   ├── users/           # routes, controller, service
│   │   │   └── newsletter/      # routes, controller, service
│   │   └── utils/               # Serialization, order numbers, pricing helpers
│   ├── prisma/                  # Schema definition & seed script
│   └── Dockerfile
│
├── frontend/                    # Next.js 15 Storefront
│   ├── src/
│   │   ├── app/                 # App Router pages (shop, products, checkout, admin, etc.)
│   │   ├── components/          # Reusable UI, home, product, account & layout components
│   │   ├── store/               # Zustand cart, wishlist, compare & UI state stores
│   │   └── lib/                 # API client & helpers
│   └── Dockerfile
│
├── docker-compose.yml          # Multi-container orchestration
└── README.md
```

---

## ⚡ Quick Start

### 1. Backend Setup

```bash
cd backend
npm install
npm run db:push
npm run db:seed
npm run dev
# Running on http://localhost:4000
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
# Running on http://localhost:3000
```

---

## 🚢 Deployment Guidelines

### Frontend (Vercel)
1. Push workspace to GitHub.
2. Connect `frontend` directory in Vercel Dashboard.
3. Environment variables: `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`.

### Backend (Railway / Render)
1. Deploy `backend` directory to Railway or Render.
2. Environment variables: `DATABASE_URL`, `CLERK_SECRET_KEY`, `STRIPE_SECRET_KEY`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.
3. Command: `npm run start`.