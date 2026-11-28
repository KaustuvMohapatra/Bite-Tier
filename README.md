# Bite Tier

A personal restaurant rating site that turns your ratings into tier lists, city by city.

## How it works

**Ratings (out of 10)**
- **Food**: how good it was
- **Price**: value for money (10 = great value)
- **Ambience**: only when you went in person

**Total** is weighted toward food:
- Went there (IRL): Food 60% · Price 25% · Ambience 15%
- Ordered in: Food 70% · Price 30%

**Two tier lists per city**
- **In person** (by vibe, pick any that fit): Chill hangout · Date spot · Best solo · Fun stuff nearby · Too crowded
- **Food** (by verdict): Recommend to a friend (8.5+) · Order again & again (7+) · Try once, not often (5+) · Do not eat (below 5). The verdict is picked from the total unless you set it yourself.

**Places**: cities are grouped into India and World (by country). Each city has a "Have you tried?" tab with a starter list of well-known spots (`suggestions.js`) plus your own "Want to go" list. Cities without a starter list still work; you just add places yourself.

## Data

Everything is saved in your browser (localStorage). Use **Export** to download a JSON backup and **Import** to restore it or move it to another device. Clearing browser data wipes it, so export now and then.

## Run locally

No build step. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
```

## Files

- `index.html`: page shell and the rating form
- `styles.css`: dark tier-list theme
- `app.js`: scoring, tier boards, routing, storage
- `suggestions.js`: starter restaurant lists per city (edit freely)
