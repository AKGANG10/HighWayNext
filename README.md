# Highway Nest — website POC

Six-page Next.js site for **Highway Nest**, a 24-hour roadside cafe on the Chennai–Kolkata Highway (AH45) near Kaza Toll Plaza.

Routes: `/` · `/menu` · `/order` · `/experience` · `/gallery` · `/visit`

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build && npm start
```

## Configure (`.env.local`, see `.env.example`)

| Variable | Effect |
| --- | --- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Destination for "Order on WhatsApp" and the WhatsApp buttons. Empty: the order opens WhatsApp pre-filled and the customer chooses the contact. The WhatsApp buttons stay hidden. |
| `NEXT_PUBLIC_PHONE_NUMBER` | Shows the Call buttons. Empty: hidden. |
| `NEXT_PUBLIC_SITE_URL` | Base URL for canonical links, the sitemap and Open Graph. |

## Content lives in `src/data/`

- `business.ts`: verified name, address, coordinates, hours, services, Google listing snapshot and links
- `menu.ts`: **demo menu and prices** (`MENU_IS_DEMO = true` shows a demo label everywhere). Replace these with the real menu.
- `facilities.ts`: only `verified: true` items are shown. Parking and the play area are hidden until confirmed.
- `media.ts` / `gallery.ts`: all photos are **free Pexels stock placeholders** (listed in `public/photos/CREDITS.md`) and the site labels them as sample photos. To use the owner's photos, replace the files in `public/photos/` and `public/photos/menu/` (same names, or update `src`, alt text and size in `media.ts`), then set `PHOTOS_ARE_PLACEHOLDERS = false`.
- `faq.ts`: the traveller FAQ on the Visit page, built only from verified facts.
- `reviews.ts`: no testimonials are invented. Add Google reviews here (with permission) to show quotes.

Brand assets: `public/brand/` (the logo you supplied, trimmed). Specs: `docs/`.

## Still to confirm before launch

`[VERIFY]` the real menu and prices, the phone and WhatsApp numbers, free toilets, parking and the children's play area, social links, and real photography.
