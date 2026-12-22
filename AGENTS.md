# GDT anatomy

Read [README.md](README.md) for controls, evidence and checks. [PLAN-1.md](PLAN-1.md) records how positions were read. [STATUS.md](STATUS.md) says where the work stands.

## Rules

- The model shows GDT as published in 2025 and 2026. Do not mix in values from GDMT or from older GDT builds without saying so.
- Keep “Reference only” on the page, the sheets and the study tables.
- Every row needs a label. Open the source before you use its S number. A value read from a figure is `measured`, never the S number. Unknown values stay `null` with `awaiting`.
- When sources disagree, show both and say which one the model follows. Do not average.
- Do not copy figures, photos or CAD from the sources.
- X is the machine axis, +X is east, Z is up. In the front view west is on the left. The arc generator stands at the east end and the injectors on the west side.
- The Lawson point describes the warm plasma only. Keep that note beside it.
- All machine text lives in `data.js` (`PAGE`, `LAWSON` and the parts). `index.html` holds no machine facts.
- Keep the four themes, offline use, hash links and `window.__app` working.
- Look at settled screenshots before you report a visual change.
- Commit only when asked. Do not push, publish or deploy without the owner's decision.
