# CollectorBase

A tiny, static, JSON-powered collections web app.

This version is set up with **Baseball Cards** as the parent collection. Individual brand/year files live under that parent, for example:

```txt
Baseball Cards
└── Topps
    ├── 1989
    └── 1990
```

It is intentionally simple:

- no build step
- no database
- no framework
- JSON datasets define the public checklist data
- browser `localStorage` stores your personal owned/wishlist/missing state
- export/import lets you back up or move your owned data
- built-in sample datasets load even if you double-click `index.html`

## How to run it

### Easiest: double-click `index.html`

The app now has embedded fallback sample data, so the included demo collections should load even when opened directly.

When you open it this way, browser security blocks the app from automatically reading additional linked JSON files from `data/collections.json`. That is normal browser behavior, not your JSON being broken.

To add extra datasets while opened directly, use the **Load Dataset JSON** button in the app.

### Better: use the local server

For normal development where `data/collections.json` automatically loads all your registered files, run the included server script.

On Windows, double-click:

```txt
start-server.bat
```

Or manually run this from inside the project folder:

```bash
python -m http.server 8000
```

Then open:

```txt
http://localhost:8000
```

You can also use VS Code Live Server.

## Folder structure

```txt
collections-web-app/
  index.html
  start-server.bat
  assets/
    css/styles.css
    js/app.js
  data/
    collections.json
    baseball-cards/topps/1989.json
    baseball-cards/topps/1990.json
    video-games/dreamcast/usa-releases.json
```

## Baseball Cards structure

`Baseball Cards` is the parent collection.

Each brand/year should be its own JSON file:

```txt
data/baseball-cards/topps/1989.json
data/baseball-cards/topps/1990.json
data/baseball-cards/donruss/1989.json
data/baseball-cards/upper-deck/1991.json
```

Then register each file in `data/collections.json`:

```json
{
  "id": "baseball-cards.donruss.1989",
  "label": "1989 Donruss Baseball",
  "type": "baseball-cards",
  "collection": "Baseball Cards",
  "brand": "Donruss",
  "year": "1989",
  "path": ["Baseball Cards", "Donruss", "1989"],
  "file": "data/baseball-cards/donruss/1989.json"
}
```

## Dataset file shape

Example brand/year dataset:

```json
{
  "id": "baseball-cards.topps.1991",
  "label": "1991 Topps Baseball",
  "type": "baseball-cards",
  "description": "Optional description.",
  "path": {
    "collection": "Baseball Cards",
    "brand": "Topps",
    "year": "1991"
  },
  "fields": [
    { "key": "number", "label": "#" },
    { "key": "name", "label": "Card" },
    { "key": "variation", "label": "Variation" },
    { "key": "team", "label": "Team" }
  ],
  "filters": [
    { "key": "team", "label": "Team" },
    { "key": "variation", "label": "Variation" }
  ],
  "items": [
    {
      "id": "1991-topps-001-base",
      "number": "1",
      "name": "Example Player",
      "variation": "Base",
      "team": "Example Team",
      "keywords": ["example player", "topps", "1991", "baseball"],
      "image": "",
      "notes": ""
    }
  ]
}
```

## Important concept

The dataset JSON should define what exists.

Your personal collection state is stored separately in the browser:

```txt
collectorbase:v2:user-state
```

That keeps your source checklist clean.

## Adding images

Put an image URL in the item’s `image` field:

```json
{
  "id": "1989-topps-001-base",
  "name": "George Bell",
  "image": "https://example.com/card.jpg"
}
```

You can also use local image paths if you add an images folder:

```json
"image": "assets/images/1989-topps-001.jpg"
```

## Next upgrades worth adding

- bulk mark owned/missing
- CSV import for datasets
- dataset builder screen
- thumbnails folder
- cloud sync with Supabase, SQLite, or a WordPress REST endpoint
- price/value fields
- printable checklist mode
