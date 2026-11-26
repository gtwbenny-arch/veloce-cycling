# VÉLOCE | High-Performance Cycling Platform

A modern, responsive cycling web application built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, and a **Convex** backend for catalog, carts, wishlists, and orders.

---

## Features

- **Aerodynamic Fleet Catalog**: Showroom for WorldTour aero road bikes, gravel machines, and time-trial platforms with stack/reach geometry and technical specifications.
- **Atelier Custom Lab Configurator**: Interactive bike builder allowing riders to customize lacquer paint finish, frame size, electronic groupset, carbon wheelset depth, cockpit dimensions, and saddle. Calculates real-time total weight, aerodynamic drag ($C_d A$), pricing, and craft lead time.
- **Mountain & Gravel Route Discovery**: Curated global climbs (Passo dello Stelvio, Mont Ventoux, Cap de Formentor, Strade Bianche) with interactive SVG elevation profiles, waypoint milestones, pacing breakdowns, and in-browser GPX track generation & download.
- **Wattage & Speed Performance Calculator**: Biomechanical & aerodynamic physics engine calculating terminal velocity, vertical ascent meters (VAM), caloric expenditure, and optimal drivetrain gear ratios.
- **E-Commerce & Cart System**: Slide-over drawer with itemized variants, quantity controls, coupon code validation (`VELOCE10`, `AERO2026`, `FREESHIP`), free global shipping threshold bar, and persistent `localStorage` sync.
- **White-Glove Checkout Flow**: Multi-step checkout simulation with shipping validation, 0% APR financing options, order confirmation, and printable receipts.
- **Precision Frame Fit Calculator**: Interactive slider tool calculating recommended frame size (49cm to 61cm) based on rider height and inside leg inseam.

---

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Bundler & Tooling**: Vite 8
- **Styling**: Tailwind CSS v4
- **Routing**: React Router DOM v7
- **Icons**: Lucide React
- **Backend**: Convex (catalog, carts, wishlists, orders) with `localStorage` as an offline fallback

---

## Local Development & Setup

### Prerequisites

Node.js (v18 or newer) and npm installed.

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Local Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

```bash
npm run build
```

The optimized static files will be generated in the `dist/` directory.

### 4. Preview Production Build

```bash
npm run preview
```

---

## Convex Backend

The catalog (bikes, gear, routes), guest carts, wishlists, and orders live in Convex.

### 1. Configure the deployment

Create `.env.local` in the project root with your publishable Convex URL:

```bash
VITE_CONVEX_URL="https://your-deployment.convex.cloud"
```

Without this value the app still runs, using the bundled TypeScript catalog and `localStorage` state.

### 2. Push the schema and functions

```bash
bunx convex dev
```

Log in when prompted and select your existing deployment. This also regenerates `convex/_generated` with fully typed function references.

### 3. Import the catalog

Generate the seed files from `src/data/`:

```bash
bun run seed:export
```

Then import each table:

```bash
bunx convex import --table bikes .convex-seed/bikes.json --replace
bunx convex import --table gear .convex-seed/gear.json --replace
bunx convex import --table routes .convex-seed/routes.json --replace
```

Once imported, the storefront reads from Convex automatically. If a table is empty, the app falls back to the bundled data.

### Backend structure

| File | Purpose |
| --- | --- |
| `convex/schema.ts` | Tables and indexes |
| `convex/catalog.ts` | Bike/gear/route queries |
| `convex/cart.ts` | Guest cart get/upsert by session id |
| `convex/wishlist.ts` | Guest wishlist get/upsert by session id |
| `convex/orders.ts` | Idempotent order creation and history |
| `src/lib/session.ts` | Anonymous browser session id |
| `src/hooks/useCatalog.ts` | React hooks with local fallback |

Carts, wishlists, and orders are keyed by an anonymous session id stored in `localStorage` (`veloce_session_id_v1`). There is no account system yet; adding Convex Auth would make this per-user instead of per-browser.

---

## Deployment to Vercel

This is a pure static frontend single-page application (SPA).

1. Connect your repository to [Vercel](https://vercel.com).
2. Framework Preset: **Vite**
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. The included `vercel.json` ensures all client-side routes rewrite seamlessly to `/index.html`.

---

## Project Structure

```
├── index.html                   # HTML entry point with fonts & metadata
├── metadata.json                # AI Studio application metadata
├── package.json                 # Dependencies and build scripts
├── vercel.json                  # Vercel SPA rewrite configuration
├── vite.config.ts               # Vite configuration with Tailwind CSS plugin
├── src/
│   ├── main.tsx                 # React application mounting
│   ├── App.tsx                  # Root layout, router, and global overlays
│   ├── index.css                # Global styles and Tailwind imports
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces (Bikes, Gear, Routes, Cart)
│   ├── data/
│   │   ├── bikes.ts             # Fleet data, specifications, geometry
│   │   ├── gear.ts              # Helmets, apparel, shoes, and hardware
│   │   └── routes.ts            # Iconic mountain routes and elevation points
│   ├── context/
│   │   ├── CartContext.tsx      # Cart state, discounts, and localStorage sync
│   │   └── WishlistContext.tsx  # Wishlist favorites state
│   ├── utils/
│   │   └── gpxGenerator.ts      # Client-side GPX XML generator & download
│   ├── components/
│   │   ├── Header.tsx           # 3-Zone Top Bar with mobile drawer & cart trigger
│   │   ├── Footer.tsx           # Warranty guarantees, newsletter, and links
│   │   ├── Hero.tsx             # 2-column split hero & engineering KPI strip
│   │   ├── BikeCard.tsx         # Product card with unboxed metadata
│   │   ├── BikeQuickViewModal.tsx # Specs, geometry matrix, and reviews modal
│   │   ├── BikeConfigurator.tsx # Interactive Atelier Custom Lab builder
│   │   ├── RouteCard.tsx        # Route card with mini elevation SVG
│   │   ├── RouteDetailModal.tsx # Route elevation curve & GPX exporter
│   │   ├── PerformanceCalculator.tsx # Physics power/speed/VAM engine
│   │   ├── CartDrawer.tsx       # Slide-over cart drawer
│   │   ├── CheckoutModal.tsx    # Multi-step checkout & receipt confirmation
│   │   ├── SearchModal.tsx      # Instant search for bikes, routes, and gear
│   │   ├── SizeGuideModal.tsx   # Precision frame sizing calculator
│   │   └── ScrollToTop.tsx      # Smooth scroll reset on route changes
│   └── pages/
│       ├── HomePage.tsx         # Hero, featured fleet, technology highlights
│       ├── BikesPage.tsx        # Complete fleet showroom with filters & sorting
│       ├── CustomLabPage.tsx    # Dedicated Atelier bike builder page
│       ├── RoutesPage.tsx       # Mountain route explorer & GPX library
│       ├── GearPage.tsx         # Technical helmets, apparel, and hardware
│       └── CalculatorPage.tsx   # Dedicated rider watt/speed telemetry tool
```
