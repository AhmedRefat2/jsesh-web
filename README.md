## JSesh-style SVG Web Editor (MVP)

### Overview
A minimal full-stack web editor that allows composing Egyptian hieroglyphs
using SVG glyphs (JSesh-compatible), with true vector copy/paste support.

### Architecture
- Backend: ASP.NET Core Web API
- Frontend: React + Vite + TypeScript

### Data Flow
1. Frontend requests glyph list from `/api/glyphs`
2. Individual glyph SVGs are fetched on demand
3. Editor composes inline SVG using `<image>` references
4. Clipboard copy writes:
   - text/html: inline SVG
   - text/plain: glyph ID sequence

### SVG Composition
Glyphs are laid out horizontally using a fixed quadrat size.
Scaling is applied for Copy Small / Copy Large presets.

### Clipboard Formats
- text/html: required to preserve vector graphics in browsers
- text/plain: fallback for environments that do not support SVG paste

### Tradeoffs
- Layout simplified to horizontal flow
- Paste supports plain-text glyph sequences only (MVP scope)
