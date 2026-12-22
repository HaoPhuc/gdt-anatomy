# Status · 22 Dec 2026, 23:45 · paused at the usage limit

Reference only. **There is no GDT model yet.** This commit holds the page shell, styles, checks and render script.

## Done
- `index.html`: viewer taken from `magnum-psi-anatomy`; all machine text now comes from `MACHINE_DOCS.PAGE`, chart from `MACHINE_DOCS.LAWSON`, plasma glow from `MachineGeometry.GLOW`.
- Tested only with stand-in data (Magnum-PSI geometry plus a dummy PAGE) in a scratch copy: workspace check 33 PASS, 2 FAIL. Both causes were edited afterwards (chart axis labels overlapped; study tables lacked "Reference only"). The tab row wrapped and was edited too. The workspace check has not been re-run.
- `checks/` suites, `hub/render.mjs`, `PLAN-1.md` (coil and vessel positions read off the 2026 overview figure).

## Not committed on purpose
`machine.js`, `data.js`, `checks/geometry.mjs`, `checks/device.js` are still the Magnum-PSI originals, on disk only. Replace them for GDT, then commit.

## Next
1. Read the ledgers in the shared notes folder: `gdt-general.md` (there, not yet read by the lead), `gdt-magnets-beams.md`, `c2w-general.md` (may be missing or partial), `lawson-chart-data.md`.
2. Write `machine.js` and `checks/geometry.mjs` (builder), `data.js` and `checks/device.js` (lead).
3. Run the checks, look at the four themes at 1440 and 390 px, then an independent review.
4. README.md, AGENTS.md, `hub/shots.json`, `hub/hub-entry.json`, renders, commit.
5. Then `c-2w-anatomy` (not started; no folder yet), reusing this `index.html`, `device.css` and `checks/`.

## Data contract the page expects
- `PAGE = {id,name,title,kind,maker,intro,introRefs,scope,home:{az,el},help:[[title,text]],pathView:{label,az,el,show,frame,pad,hint},run:{title,lead,steps:[[title,desc,[partIds],[S]]],inspect:[label,partId]},story?:[[when,what,[S]]],claims?:{lead,rows:[[text,[S]]]},figureRefs,figures:[[partId,specLabel,shownLabel] x4],materials:[[tone,name]]}`
- `LAWSON = {lead,t:[min,max],n:[min,max],curve:{name,what,tag,points},points:[{name,what,t,n,tag,kind:'own'|'ref',at?}],notes:[[text,[S]]]}`
- `MachineGeometry.SCALE = {unit,cmPerUnit,floorZ,floorR,dist,zMax}`, `.ART = {view,coils:[[x,width,radius,hot?]],axis}`, `.GLOW = {tube:[[x,r,b]],core?,rim,mid,hot,gain,coreGain}`

## Checks (one browser run at a time)
    node checks/check-data.mjs data.js --cite-file index.html --release
    node checks/geometry.mjs
    node checks/check.mjs . checks/smoke-core.json out/core     # then smoke-look, smoke-phone
    node checks/pack.mjs ; node checks/check.mjs . checks/offline.json out/offline
    node hub/render.mjs
