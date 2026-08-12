# BOIZ Clothing — Premium Streetwear E-Commerce

**Find Your Tribe.** A production-ready fashion e-commerce platform built for Gen Z streetwear culture.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)

## Features

### Storefront
- Cinematic hero with GSAP animations & Framer Motion
- Product catalog with filters, search & voice search
- Product pages with image gallery, size guide, reviews, FAQs
- Shopping cart, wishlist, compare products
- Guest & authenticated checkout
- Stripe + Razorpay dual payment support
- Order tracking, returns & exchanges
- User dashboard with loyalty program
- PWA-ready, dark/light theme, mobile bottom nav

### Admin Dashboard (`/admin`)
- Analytics dashboard (revenue, orders, users, inventory)
- Product CRUD with inventory management
- Order management (status updates, refunds, CSV export)
- Coupon management
- Category & collection management
- Banner & homepage CMS
- Site settings (colors, logo, SEO, hero text)
- Customer management

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| UI | Shadcn-style components, Framer Motion, GSAP |
| State | Zustand, TanStack Query |
| Forms | React Hook Form + Zod |
| Auth | Clerk (Google, GitHub, Email) |
| Database | PostgreSQL + Prisma ORM |
| Payments | Stripe + Razorpay |
| Storage | Cloudinary |
| Email | Resend |

## Quick Start

### Prerequisites
- Node.js 20+
- PostgreSQL (local Docker or Supabase)

### 1. Clone & Install

```bash
npm install
```

### 2. Environment Setup

```bash
cp .env.example .env
```

Fill in your environment variables (see [Environment Variables](#environment-variables) below).

### 3. Database Setup

**Option A: Docker (recommended for local dev)**

```bash
docker compose up postgres -d
```

**Option B: Supabase**

Create a project at [supabase.com](https://supabase.com) and copy the connection string to `DATABASE_URL`.

### 4. Push Schema & Seed

```bash
npm run db:push
npm run db:seed
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXT_PUBLIC_APP_URL` | App URL (http://localhost:3000) |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key |
| `CLERK_SECRET_KEY` | Clerk secret key |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `RAZORPAY_KEY_ID` | Razorpay key ID |
| `RAZORPAY_KEY_SECRET` | Razorpay key secret |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Razorpay public key |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `RESEND_API_KEY` | Resend email API key |

## Deployment

### Vercel (Frontend)

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add all environment variables from `.env.example`
4. Deploy

### Supabase (Database)

1. Create PostgreSQL project
2. Set `DATABASE_URL` in Vercel env vars
3. Run migrations: `npx prisma db push` (from CI or locally against prod URL)

### Railway (Optional Backend)

For background jobs or separate API services, deploy using the included `Dockerfile`.

### Webhook Setup

**Stripe:** Point webhook to `https://yourdomain.com/api/webhooks/stripe`
- Events: `checkout.session.completed`, `payment_intent.payment_failed`

**Razorpay:** Point webhook to `https://yourdomain.com/api/webhooks/razorpay`

## Admin Access

1. Sign up via Clerk at `/sign-up`
2. Update your user role in the database:

```sql
UPDATE "User" SET role = 'ADMIN' WHERE email = 'your@email.com';
```

Or use Prisma Studio: `npm run db:studio`

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── admin/              # Admin dashboard
│   ├── api/                # API routes & webhooks
│   ├── products/           # Product detail pages
│   ├── shop/               # Shop listing
│   └── checkout/           # Checkout flow
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── layout/             # Header, footer, nav
│   ├── home/               # Homepage sections
│   ├── shop/               # Shop components
│   ├── product/            # Product detail
│   └── admin/              # Admin components
├── lib/
│   ├── actions/            # Server actions
│   ├── validations/        # Zod schemas
│   ├── prisma.ts           # Database client
│   ├── stripe.ts           # Stripe integration
│   └── razorpay.ts         # Razorpay integration
├── store/                  # Zustand stores
└── test/                   # Vitest tests
prisma/
├── schema.prisma           # Database schema
└── seed.ts                 # Seed script
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run db:push` | Push schema to database |
| `npm run db:seed` | Seed sample data |
| `npm run db:studio` | Open Prisma Studio |
| `npm test` | Run tests |

## Testing

```bash
npm test
```

## Docker

Full stack with PostgreSQL:

```bash
docker compose up -d
```

## Brand

- **Primary Color:** Blue `#2563EB`
- **Accent:** Pastel Pink `#F9A8D4`
- **Background:** Off White `#FAFAF9`
- **Tagline:** Find Your Tribe.

Replace `/public/logo.svg` with your uploaded BOIZ logo.

## License

Private — BOIZ Clothing © 2026
