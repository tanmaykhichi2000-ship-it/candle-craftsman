# Candle Craftsman

A custom-coded store for handmade soy wax candles: Next.js (App Router), with its own database
and admin panel. Needs Node.js 24 or later.

## Run it

```powershell
npm run dev
```

For the production version:

```powershell
npm run build
```

```powershell
npm start
```

The first run creates `data/store.db` filled with demo content.

## Admin panel

Open `/admin`. The password is `ADMIN_PASSWORD` in `.env.local` (change it there, then restart).
`.env.local` is private: do not share or commit it. On a new machine create it with:

```
ADMIN_PASSWORD=choose-a-long-password
SESSION_SECRET=a-long-random-string
SITE_URL=https://your-domain.example
```

From the admin you can edit products (sizes, prices, stock, photographs, notes, details),
collections, fragrance families, pages, journal articles, coupons, the homepage and store
settings (logo, announcement, shipping charges, contact and social links). You can also manage
order status, approve reviews, and read messages, newsletter sign-ups and customers.

Text in `[square brackets]` shows highlighted on the site as information still to be supplied.

## Adding your real products

1. The Candle Craftsman logo is already in place. To replace it, upload another in **Store settings**.
2. In **Products**, edit or add each product, upload its photographs and fill in the details.
   Anything left empty shows as "To be confirmed".
3. Untick **Demo entry** once a product is real. Only real products go into the sitemap and
   are described to search engines.
4. Delete the demo products, the `DEMO10` coupon and the sample journal articles.

## Product videos

In **Videos & reels**, add a video for the homepage row: upload an MP4 or WebM (up to 60 MB, filmed
upright, ideally under 30 seconds), give it a caption, an optional cover image and the product it
shows. Videos play silently while on screen and open with sound when tapped. Instagram or YouTube
links cannot be played there; upload the video file itself. Until a video is added, the row shows
four marked placeholders.

`catalogue-template.csv` lists the details to collect. `brand-assets/` is where to put files
you want built in.

## Not connected yet

- **Payments.** No gateway. Orders are saved as "Awaiting payment" and no money is taken.
  The integration point is `lib/server/payments.ts`.
- **Email.** No order confirmations, newsletter sending, contact notifications or password reset.
- **Social links, contact details, policies.** Placeholders.

## Demo content to replace

- Product names, sizes, prices, stock and the shipping charges.
- Policy pages, the founder's story, care advice and process descriptions.
- All photographs (candles, rooms, gifting, workshop) are free Unsplash stock, hot-linked. None of them
  show your products.
- The five homepage videos are free Pexels clips, hot-linked, and do not show your products. Delete
  them in **Videos & reels** once you upload your own.
- Check trademark and domain availability for "Candle Craftsman".
- Have the privacy and terms pages reviewed by a legal adviser.

## Hosting

The store writes to `data/` (database and uploaded images), so it needs a host with a
persistent disk, such as a VPS or a container with a volume, running as a single instance.
It will not keep data on serverless hosting (for example Vercel) without moving to a hosted
database and file storage. Back up the `data/` folder. Set `SITE_URL` to the real address
and serve over HTTPS (sign-in cookies require it in production).

The sign-in attempt limit is held in memory; add rate limiting at the host or proxy too.

## Other

- `/brand` is the brand book, in the store's colours and typefaces. The store does not link to
  it. `npm run logo` remakes the logo files, tab icon and share image from `brand-assets/logo/`.
  The PDF in `brand-kit/` is `/brand` saved with its "Print or save as PDF" button; export it
  again after changing the page.
- Earlier versions are saved in `../candle-craftsman-v1-editorial` and `../candle-craftsman-v2-store`.
