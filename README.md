# Sade's Vault Valley

**One of each. That's it.** A numbered archive of vintage & preloved clothing.
Every piece is one of one — held, washed, measured and photographed before it gets a number. Nothing restocks; sold pieces stay archived forever.

Live site: https://williamsisaac823-png.github.io/sades-vault-valley/

## What this is

A fast, dependency-free static site (plain HTML/CSS/JS) built from the Vault Valley design system:

- **Type:** Anton (display) · Azeret Mono (numbers/labels) · Archivo (body)
- **Palette:** deep purple `#221A38`, violet `#8B5CF6`, lavender `#C4B0FF`, lilac `#E9E3FB`, paper `#F7F5FB`, ink `#101010`, ember `#FF3B1F`, lime `#D9F24B`
- **Background art:** hand-drawn SVGs in `assets/bg/` (grain, halftone, SKU ledger, stamps, checker, barcode, marquee tapes)

Pages: Home · Archive (with tag pages, filter/sort sheet) · Item pages · Sold archive (stamp animation) · About.

## Updating the catalog

Everything lives in `js/data.js`:

- **Add an item:** copy an entry in `ITEMS`, change the fields.
- **Add photos:** drop files in `assets/photos/` and list them, e.g.
  `photos: ["assets/photos/0134-a.jpg", "assets/photos/0134-b.jpg"]`
  (items without photos automatically get the numbered archive tile).
- **Make BUY buttons live:** paste the real Vinted/Depop/eBay listing URL into `link1` / `link2`.
- **Mark something sold:** move it from `ITEMS` to `SOLD`.

## Before real launch

- [ ] Add real product photos
- [ ] Paste real marketplace listing links
- [ ] Wire the email form to a provider (see the marked block in `js/app.js`)
- [ ] Point Instagram bio at the live URL
