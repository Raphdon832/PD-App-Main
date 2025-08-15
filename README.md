
# PD App — Simplified MVP (React)

A lightweight front‑end MVP for a pharmacy marketplace:
- Pharmacies register and upload products.
- Users register, browse products, add to cart, and place orders.
- After checkout, a WhatsApp message is generated to contact a rider with order details.

> Storage is **localStorage** for demo purposes. Replace with Firebase or your backend when ready.

## Quick start

```bash
# 1) Ensure Node 18+ is installed
# 2) Install deps & run
npm install
npm run dev
```

Open the URL printed by Vite (default http://localhost:5173).

## Tech
- React + Vite
- React Router
- Zustand for state
- Vanilla CSS

## Next steps (when moving beyond MVP)
- Swap localStorage for Firebase (Auth, Firestore) or your Node API.
- Add pharmacy verification and KYC.
- Add payments (Paystack/Flutterwave).
- Integrate a Driver app / dispatch service.
- Implement role‑based authorization on the backend.
- Add product images and categories.
- Pagination, search, and stock controls.
- Replace WhatsApp link with proper job dispatch.
