# ShelfLife Radar

![ShelfLife Radar cover](./docs/github-cover.svg)

Local-first expiry tracking for small shops, convenience stores, and community groceries.

ShelfLife Radar helps store staff record product photos, shelf locations, quantities, expiry dates, and reminder windows in one lightweight browser app. The goal is simple: reduce manual shelf checks, catch near-expiry stock earlier, and keep a clear handling log for discounting, removal, return, sale, or waste.

## Why This Exists

Small stores often manage expiry checks with paper notes, memory, or manual shelf-by-shelf inspection. That makes it easy to miss products that should be discounted or removed before they expire.

ShelfLife Radar is a local app for that exact workflow:

- Take a photo or upload a product image
- Record expiry date and shelf location
- See near-expiry and expired stock in one dashboard
- Export the ledger for review or reporting

## Features

- Local-first browser app with no cloud dependency
- Product photo capture or image upload
- Product name, category, location, quantity, notes, and expiry date fields
- Configurable reminder window such as 3, 7, 15, 30, or 60 days
- Dashboard counts for normal, warning, expired, and handled items
- Handling states for discounted, sold, removed, returned, and wasted goods
- Search, filter, and sort for daily shelf review
- CSV and JSON export
- JSON import for backup restore
- Browser notifications for urgent stock checks

## Current Scope

This first version is intentionally small and practical.

It does not try to be a full ERP, POS, or warehouse suite. It focuses on one reliable loop:

1. Record a product quickly
2. Get reminded before expiry
3. Track what happened to that stock

## Run Locally

```powershell
npm run dev
```

Then open:

```text
http://localhost:5178
```

## Project Structure

```text
public/
  app.js
  index.html
  styles.css
docs/
  github-cover.svg
server.mjs
package.json
```

## Roadmap

- Barcode field and faster intake workflow
- Batch import for repeated products
- Better mobile camera-first layout
- Optional SQLite storage mode
- Printable near-expiry action sheet
- OCR-assisted date capture experiment

## License

MIT. See [LICENSE](./LICENSE).
