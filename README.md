# clothing-page
# VOLT RACK

Landing page for a thrift store selling streetwear and jewellery.

## Files
- `index.html`: page shell, loads fonts and React 18 from a CDN
- `styles.css`: layout, colour themes, racks and animations
- `app.js`: React components, product data, filter, cursor glow and scroll effect

## Run it
Keep the files in one folder and open `index.html` in a browser. You need an internet connection for React and the fonts. There is no install or build step.

## Features
- Filters: All, Men, Women, Jewellery, each with its colour theme
- Angled clothing racks (two racks of five for Men and Women)
- Hero photos float onto the rack as you scroll (All view only)
- Darker glow that follows the cursor or touch

## Editing
- Products: `ITEMS` and `MORE` in `app.js`, as name, category, shape, price (GH₵), size
- Colours: the `:root` rules in `styles.css`
- Glow size: `circle 135px` in `styles.css`

## Still placeholder
Products, prices, sizes, garment shapes and social handles. There is no cart, payment or backend yet.

## Possible next steps
Add real photos, product detail views, then turn it into an app (for example with Vite and React).
