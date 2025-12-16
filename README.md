# 👟 Modern Niche E-commerce

A full-stack e-commerce application built with **Next.js 15**, **Prisma**, **Stripe**, and **Zustand**. This project features a persistent shopping cart, server-side product rendering, and a complete checkout flow with real-time order status updates via Webhooks.

![Project Preview](https://via.placeholder.com/1200x600?text=Project+Screenshot+Here)
## 🚀 Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS, Lucide React
- **State Management:** Zustand (with LocalStorage persistence)
- **Database:** PostgreSQL (via Neon Serverless)
- **ORM:** Prisma
- **Payments:** Stripe API & Webhooks

## ✨ Key Features

- **🛒 Persistent Cart:** Shopping cart state is preserved even after page refreshes (Client-side persistence).
- **⚡ Server-Side Rendering (SSR):** Product listings are fetched directly on the server for optimal performance and SEO.
- **💳 Secure Checkout:** Full integration with Stripe Checkout Sessions.
- **🔄 Real-time Order Updates:** Uses Stripe Webhooks to automatically update order status in the database from `PENDING` to `PAID`.
- **📱 Responsive UI:** Mobile-friendly sidebar cart and product grid.
- **🔐 Type Safety:** End-to-end type safety with TypeScript and Prisma generated types.

## 🛠️ Environment Variables

To run this project, you will need to add the following environment variables to your `.env` file:

```env
# Database (Neon/Postgres)
DATABASE_URL="postgresql://user:password@host/db?sslmode=require"

# Stripe Keys (Dashboard > Developers > API Keys)
STRIPE_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."

# Stripe Webhook Secret (Dashboard > Developers > Webhooks)
STRIPE_WEBHOOK_SECRET="whsec_..."

# App URL
NEXT_PUBLIC_URL="http://localhost:3000"
