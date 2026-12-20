# EVERMARK

**Some moments stay with us.**  
*For the moments that become part of you.*

**Live Demo:** https://evermark-production.up.railway.app

Evermark is a quiet-luxury concept jewelry storefront centered around **The Memory Arc**—a minimalist open gold circle crossed by a single curved line. Designed for frontend visual storytelling, motion, and emotional clarity rather than live checkout or backend commerce.

## Judge Demo Walkthrough

1. **Home Opening**: Watch The Memory Arc draw in champagne gold, a pinpoint of light trace its curve, and the presentation box open to reveal **Open Vow** (`Skip intro` and `Replay opening` controls included).
2. **Choose a Moment (*The Moment Becomes a Mark*)**: Click **Find your Evermark** → select **A promise**, **A beginning**, or **A moment of my own** → choose or type a short phrase/date → watch the Memory Arc draw around your words and transform into the piece outline.
3. **Inspect Piece & The Light Archive**: Open the product view to switch across **On person** (*Worn daily / Evening / Heirloom* styling settings), **Close-up** (cursor/tap light beam illuminating macro details & Archive Cards), and **The piece** (scroll-driven shadow play).
4. **Discover by Feeling & Constellation Map**: Filter the collection by **Calm**, **Bold**, **Playful**, or **Devoted**, or toggle **Constellation** to browse pieces along the Memory Arc star map.
5. **Make It Yours & Gift Note**: Preview live curved engraving (`Serif italic` / `Sans capitals`) and compose a **Gift in one sentence** card (`Ivory`, `Midnight`, `Wine`) sealed with The Memory Arc.

## Project Structure

- `index.html` — Entry shell, Google Fonts (`Cormorant Garamond`, `Hanken Grotesk`), and shared SVG `<defs>` (`#arc`, metallic/garnet gradients)
- `style.css` — Warm ivory, deep espresso, antique gold, and wine-red design system with reduced-motion support
- `art.js` — Product catalog, SVG Memory Arc geometry, hero box opening, morphing stage, engraving plate, and Light Archive macro hotspot explorer
- `pages.js` — Route views (`Home`, `Discover`, `Collection` + Constellation Map, `Product`, and `Gift`)
- `main.js` — Hash router, Moment modal controller, pointer/touch Light Archive beam, continuous scroll shadow play, and interactive bindings
- `assets/` — Bespoke `3:4` editorial worn portraits and macro close-up imagery
- `server.js`, `package.json`, `railway.json` — Zero-dependency Node static server configured for Railway deployment

## Run Locally

```bash
npm start
# Opens on http://localhost:4173
```
