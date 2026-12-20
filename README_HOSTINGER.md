# DEA Premium Gold Cooking Oil — Hostinger Deployment Guide

This is a static **Vite + React + Tailwind CSS** website for **DEA Gold Industries** ready to upload directly to Hostinger's `public_html` folder.

## Included Business Details

- **Brand:** DEA — Premium Gold Cooking Oil (`DEA Gold Industries`)
- **Pricing (PKR):**
  - 1 Litre — PKR 550
  - 2 Litres — PKR 1,000
  - 3 Litres — PKR 1,500
  - 5 Litres — PKR 2,500
- **Contact / WhatsApp Numbers:**
  - `0333-4767854`
  - `0331-4361782`
  - `0337-7235835`
- **Official Gmail:** `deagoldindustries3@gmail.com`

## Build & Upload to Hostinger

1. Install dependencies and build:

```bash
npm install
npm run build
```

2. Log in to **Hostinger hPanel** → **Files → File Manager** → open `public_html/`.
3. Remove any placeholder file (such as `default.php`) if present.
4. Upload the entire **contents** of your `dist/` folder into `public_html/` (including `index.html`, `favicon.svg`, `.htaccess`, `assets/`, and `src/assets/`).
5. Verify `.htaccess` is present (enable *Show Hidden Files* in File Manager if needed).

## Editing Details Later

All product prices, images, contact numbers, and Gmail settings live in `src/data/catalog.ts`.
