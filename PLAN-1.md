# Plan 1 · GDT study model

Reference only. Axis on X in centimetres, +X = EAST (right in the published layout), Z up, midplane at X = 0.

## Method for positions

The 2026 J. Plasma Phys. overview prints the machine layout above a field plot with a metre scale (its figure 2).
Positions were read from the 3750 px wide figure against that axis (320 px per metre).
The central cell then measures 1.00 m across, so the drawing has one scale in both directions.
Reading error is about ±3 cm. The drawing is a schematic, and two of its loops sit 3 to 4 cm from their stated positions, so the true error can be larger.
Every value read this way carries the tag `measured`, never the paper's own source tag.

## Read-offs (cm from midplane, outer radius r, axial width w)

| Item | West | East |
| --- | --- | --- |
| Solenoid coils (10) | −30, −92, −151, −211, −265 | 28, 89, 148, 208, 262 |
| Cone coils (2) | −311 | 309 |
| Mirror coils (2, two windings each) | −352 | +349 |
| Expander coils (6) | −392 · −432 (r 95, w 6) · −506 · −597 (r 90, w 5) | +390 · +482 |
| Central cell | cylinder r 50 from −267 to +264; step to r 41.5; cone to r 10 at −334 / +330; throat r 3.5 at the mirror | same |
| Neck | r 14 from −372 to −384; r 30.5 from −384 to −431 | r 14 from +369 to +381; r 30.5 from +381 to +396 |
| Expander tank | −431 to −595, r 100, rounded ends (corner radius about 45) | +396 to +559, r 100 |
| East end flange | none | +558 to +565, r 35 |
| Limiters | −330, opening r 4 | +326, opening r 4 |
| End plates (absorbers) | −534, r 74 | +445, r 37, central opening for the arc generator |
| Arc plasma generator | none | tip +448 to +470 (r 8.5), body +470 to +558 (r 10.5) |
| Gas valve | −340, below, not labelled | +337, below |
| Neutral beam (along its own axis, s from the crossing point) | port duct r 14.5 from the cell wall to s 134 · neck r 18 to s 172 · neutraliser tank r 37 from s 175 to 254 · neck r 10 to s 270 · ion source r 25 from s 270 to 346 | dump duct r 14.5 to s 135 · dump box r 19 from s 138 to 178 |

Beams cross the axis at 45° near the midplane: they come from the west and end in dumps on the east side.

## Coil sections

Inner and outer radius and axial width come from the coil drawing in the operator's preprint 2025-08 (its figure 1.2), read against its grid lines: ±1 cm in radius, ±2 cm along the axis. The two sources agree on the positions to within 4 cm.

| Coil | r inner | r outer | width |
| --- | --- | --- | --- |
| Solenoid, 28–30 · 89–92 · 148–151 · 208–211 · 262–265 | 57 | 61 · 62.5 · 66 · 64.5 · 67 | 5 · 5 · 9 · 18 · 18 |
| Cone | 27 | 38.5 | 15.5 |
| Mirror, outer winding | 11 | 22 | 13 |
| Mirror, inner winding | 4.5 | 7.5 | 6.5 |
| Expander, 390–392 | 57 | 60 | 8 |
| Expander, −506 and +482 | 115 | 124.5 | 8.5 |

The preprint disagrees with itself on the tank coils: its coil drawing has one per end, its machine layout has three west and one east. The 2026 layout and its CAD view also show three west and one east, so the model follows those.

## Beams and microwaves in three dimensions

The CAD top view in the 2026 paper (its figure 11) shows the injectors in stacks on two opposite sides, and the microwave window on the +Y side at −238 cm with two mirrors outside the vessel. Injector azimuths are not published. The model uses four per side at 18° and 54° above and below the horizontal (`assumed`).

## Split

- `machine.js` and `checks/geometry.mjs`: builder. `data.js`, page, styles, other checks, docs, renders: lead.
- Reviewer: checks numbers against the sources, then hunts for bugs.
