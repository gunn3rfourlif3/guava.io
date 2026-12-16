# Guavaa.io

Retro-modern-futuristic hardware store. Next.js (App Router) + TypeScript + Tailwind v4.

## Run
    npm install
    npm run dev      # http://localhost:3000
    npm run build

## Structure
- `lib/products.ts` — catalogue data (prices in ZAR)
- `components/DeviceArt.tsx` — placeholder vector product art (swap for photography)
- `app/page.tsx` home · `app/shop` catalogue · `app/shop/[slug]` product page
- `app/globals.css` — design tokens: ink, gunmetal, haze/mist, guava pink, lime

## Next
Cart + checkout, payments (PayFast/Stripe), real product data/CMS, photography.
