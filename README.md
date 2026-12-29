# GDT · Interactive anatomy

A 3D study page about the Gas Dynamic Trap, a magnetic mirror machine at the Budker Institute of Nuclear Physics in Novosibirsk.

Open [index.html](index.html) in a browser with WebGL. The page needs no build step and no internet, except to open the sources.

**Reference only.** The layout follows published drawings. Hardware details are schematic. Do not use the model for engineering, installation or maintenance.

## Explore

- **Along the plasma** opens the machine and shows how the plasma narrows at both mirrors and widens in the end tanks.
- **Cutaway** removes the front half. **Explode** separates the parts. **Vessel** hides the central cell.
- **How it works** explains one shot in six steps and lists the main dates.
- **Lawson** places GDT on the Lawson chart next to four other machines.
- Double-click a part to inspect it alone. **Take apart** moves its pieces in steps. Injectors and mirror coils come apart furthest.
- **Install** lists the 20 separable joints that are drawn, adds up their drawn parts and prints or saves them as CSV. The joints are illustrative. Seals, torques and sizes read “Awaiting owner data”.
- **Study tables** saves every value and source as one HTML file.
- The cube menu switches between Colour, Greyscale, Blueprint and Hologram. **Copy link** keeps the current view.
- On a phone, scroll down for the tables and tap **Diagram** to return.

| Action | Input |
| --- | --- |
| Turn, pan, zoom | Drag, Shift-drag or right-drag, wheel or pinch |
| Camera keys | Arrows, Shift with arrows, + and − |
| Home, preset views | 0, or 1 to 4 |
| Search, inspect | / and I |
| Cutaway, central cell, plasma | C, H, P |
| Explode, spread | E, [ and ] |
| Next piece, ghost | Comma and period, G |
| Take apart | T |
| Sheets, tidy, zoom to a sub-part | S, L, Z |
| Step back | Esc, Backspace |

Voice and hand control are optional. Voice uses the browser speech service, which may send audio to its provider. Hand control loads extra code and uses the camera.

## Evidence

Units are centimetres. X is the machine axis with +X to the east, Z is up, and X = 0 is the midplane.

| Label on the page | Meaning |
| --- | --- |
| Published · S1 to S13 | The source was opened and the value found there. |
| Read from a figure | Read from a published figure against its own scale. About ±3 cm for positions and ±1 cm for coil radii. |
| Derived | Calculated from published values. |
| Assumed | A drawing choice. |
| Not found | No public value was found. The field stays empty. |

[PLAN-1.md](PLAN-1.md) explains how positions were read. The main sources are the 2026 status paper (S1), the operator's 2025 report (S11) and the 2017 review (S2). The page lists all of them with links.

Where sources disagree, the page says so:

- Expander tank diameter: 2 m on drawings, 2.6 m in one text. The model uses 2 m.
- Tank coils: one per end in one drawing, three west and one east in the layouts. The model follows the layouts.
- Midplane field: 0.35 T in 2026, 0.33 T in 2025.
- Limiters and the west absorber stood in other places in older drawings.

## Open data gaps

- Conductor, turns, cooling and support structure of every coil
- Directions of the eight injectors around the axis (assumed: four per side)
- Wall thickness and material of the vessel and tanks
- Material and ring sizes of the absorbers, size and material of the limiters
- Neutron yield per shot
- An energy confinement time from a primary source. The chart uses a table from a review.
- Pump positions and support frames

## Files

- `data.js`: values, sources, connections, page text and chart data
- `machine.js`: 3D geometry and movements
- `index.html`: viewer. `workspace.css`, `device.css` and `fonts.css`: styles
- `vendor/`: Three.js r160 with its licence. The fonts carry their OFL licences.
- `checks/`: data, geometry and browser checks
- `hub/`: entry and transparent renders for the Fusion Anatomy Hub

## Check

Needs Node 18 or newer and Chrome or Edge. The renders also need Python with Pillow. Run one browser check at a time.

```powershell
node checks/check-data.mjs data.js --cite-file index.html --cite-file data.js --release
node checks/geometry.mjs
node checks/check.mjs . checks/smoke-core.json out/core
node checks/check.mjs . checks/smoke-look.json out/look
node checks/check.mjs . checks/smoke-phone.json out/phone
node checks/check.mjs . checks/smoke-install.json out/install
node checks/check.mjs . checks/parity.json out/parity
node checks/pack.mjs
node checks/check.mjs . checks/offline.json out/offline
node hub/render.mjs
```

`pack.mjs` writes `GDT.html`, a single file that works on its own. Git ignores it and `out/`.

<!-- fusion-anatomy-machines:start -->
## All Fusion Anatomy machines

This repository is one machine in the [Fusion Anatomy Hub](https://github.com/HaoPhuc/fusion-anatomy-hub). Shared viewer code lives in [fusion-anatomy-frame](https://github.com/HaoPhuc/fusion-anatomy-frame), and the build skill is [fusion-machine-anatomy](https://github.com/HaoPhuc/fusion-machine-anatomy).

- [C-2W](https://github.com/HaoPhuc/c-2w-anatomy)
- [DIII-D](https://github.com/HaoPhuc/diii-d-anatomy)
- [EU-DEMO](https://github.com/HaoPhuc/eu-demo-anatomy)
- [FuZE](https://github.com/HaoPhuc/fuze-anatomy)
- **[GDT](https://github.com/HaoPhuc/gdt-anatomy) (this repository)**
- [ITER](https://github.com/HaoPhuc/iter-anatomy)
- [JET](https://github.com/HaoPhuc/jet-anatomy)
- [JT-60SA](https://github.com/HaoPhuc/jt-60sa-anatomy)
- [LHD](https://github.com/HaoPhuc/lhd-anatomy)
- [Magnum-PSI](https://github.com/HaoPhuc/magnum-psi-anatomy)
- [MAST Upgrade](https://github.com/HaoPhuc/mast-u-anatomy)
- [MinimaK SPM1](https://github.com/HaoPhuc/minimak-spm1-anatomy)
- [NIF](https://github.com/HaoPhuc/nif-anatomy)
- [OMEGA](https://github.com/HaoPhuc/omega-anatomy)
- [Polaris](https://github.com/HaoPhuc/polaris-anatomy)
- [RFX-mod](https://github.com/HaoPhuc/rfx-mod-anatomy)
- [SPARC](https://github.com/HaoPhuc/sparc-anatomy)
- [SSPX](https://github.com/HaoPhuc/sspx-anatomy)
- [STEP](https://github.com/HaoPhuc/step-anatomy)
- [Wendelstein 7-X](https://github.com/HaoPhuc/wendelstein-7x-anatomy)
- [WEST](https://github.com/HaoPhuc/west-tokamak-anatomy)
- [Z Machine](https://github.com/HaoPhuc/z-machine-anatomy)
- [ZETA](https://github.com/HaoPhuc/zeta-anatomy)

<!-- fusion-anatomy-machines:end -->
