# Design Your Own T-Shirt

A static T-shirt customizer for Gen Z-focused apparel drops. The site lets users pick a blank color, write their own phrase, choose a print style, adjust placement, and download an editable SVG starter.

## Start

```bash
node server.mjs
```

Then open `http://localhost:4173`.

## Public Sharing

This project is ready for Jekyll/GitHub Pages. See `DEPLOY.md` for the upload steps and included GitHub Actions workflow.

## What You Can Do

- Type a custom main phrase, accent label, and small caption.
- Choose T-shirt blank colors including ivory, black, aqua, moss, lilac, and indigo.
- Change print color, shadow color, size, placement, and tilt.
- Pick from Gen Z phrase presets such as `Aura Check`, `Ate Again`, `Locked In`, and `Delulu Dept`.
- Pick from 21 modern relationship terms such as `Situationship`, `Ghosting`, `Breadcrumbing`, and `Textationship`.
- Each relationship term loads matching abstract SVG artwork into the live preview and exported file.
- Use trend templates such as `Shell Signal`, `Layer Error`, `No Logo Pls`, and `Pack Light`.
- Download the result as an SVG for editing or print prep.

## Project Structure

- `index.html` - customizer interface.
- `styles.css` - responsive layout, controls, and live T-shirt mockup.
- `app.js` - live preview, presets, randomizer, and SVG export.
- `server.mjs` - dependency-free local preview server.
- `assets/print-ready/` - earlier editable SVG design starters.

## Production Notes

- Open downloaded SVGs in Illustrator, Figma, Affinity Designer, or Inkscape.
- Convert text to outlines before sending to a printer.
- Test the first sample at a 12 x 14 inch chest print area.
- Use DTG or DTF for one-off samples, then convert winning designs to spot-color screen prints for larger runs.

## Relationship Term Artwork

The modern-love preset library uses the terms supplied from Rocket Health's relationship glossary and related explainers. The abstract images are original SVG symbols designed for print: unclear loops for `Situationship`, disappearing shapes for `Ghosting`, dotted trails for `Breadcrumbing`, orbit paths for `Orbiting`, and similar visual metaphors.
