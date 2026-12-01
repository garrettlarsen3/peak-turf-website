# Peak Turf & Landscaping website

Static, SEO-focused site for peakturfandlandscaping.com.

- `src/data.mjs`: business info, services, service areas, FAQ, reviews
- `src/build.mjs`: page definitions; builds every page into `dist/`
- `src/sections.mjs`, `src/layout.mjs`: shared page sections and layout
- `site/img/`: optimized photos used on the site · `photos/`: originals
- `DESIGN-NOTES.md`: design direction and open questions

Build: `npm run build` · Preview: `npm run preview` (http://localhost:4300)

Not live yet: the quote form falls back to email until a lead endpoint (`/api/quote`) is connected, and the domain still points at the old site.
