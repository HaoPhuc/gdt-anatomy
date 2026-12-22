# Plan 1 · GDT study model

Reference only. Axis on X in centimetres, +X = EAST (right in the published layout), Z up, midplane at X = 0.

## Method for positions

The 2026 J. Plasma Phys. overview prints the machine layout above a field plot with a metre scale (its figure 2).
Positions were read from the 3750 px wide figure against that axis (−5 m to +5 m = 3202 px, so 320 px per metre).
The central-cell outline then measures 1.0 m across, which agrees with a common scale in both directions.
Reading error: about ±3 cm for an edge. The drawing is a schematic, so the true error can be larger.
Every value read this way carries the tag `measured`, never the paper's own source tag.

## Read-offs (m from midplane · outer radius m · axial width m)

| Item | West | East |
| --- | --- | --- |
| Central-cell coils | −0.30 −0.92 (r 0.62, w 0.055) · −1.51 (r 0.68, w 0.10) · −2.11 (r 0.66, w 0.18) · −2.65 (r 0.69, w 0.18) · −3.11 (r 0.40, w 0.18) | mirror image, 0.28 0.89 1.48 2.08 2.62 3.09 |
| Mirror coils | −3.52 (r 0.22, w 0.14) | +3.49 |
| Expander coils | −3.92 (r 0.61, w 0.10) · −4.32 (r 0.95, w 0.06) · −5.06 (r 1.26, w 0.08) · −5.97 (r 0.90, w 0.05) | +3.90 (r 0.61) · +4.82 (r 1.25) |
| Central cell | cylinder r 0.50 from −2.67 to +2.64, cones to r 0.10 at ±3.30, throat r 0.04 at the mirror | same |
| Neck | r 0.14 from ±3.70, r 0.30 from ±3.83 | same |
| Expander tank | −4.30 to −5.94, r 1.00, rounded ends | +3.95 to +5.58, r 1.00 |
| Limiters | −3.28 | +3.26 |
| Absorber | −5.32, r 0.73 | +4.44, r 0.37 |
| Arc plasma generator | none | +4.47 to +5.58, r 0.11 |
| ECRH launcher | −2.39, from above | none |
| Neutral beams | 45° to the axis, enter from the west side, cross the axis near the midplane, dumps on the east side | |

## Split

- `machine.js` and `checks/geometry.mjs`: builder. `data.js`, page, styles, other checks, docs, renders: lead.
- Reviewer: checks numbers against the sources, then hunts for bugs.
