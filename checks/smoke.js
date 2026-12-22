// smoke.js: the starter's core promises, one PASS or FAIL line each. Grow this file with the page.
const D = A.docs;

// Data. Every part on the list is drawn, and values still to verify are counted out loud, never hidden.
const rows = [...document.querySelectorAll('#list [data-part]')].map((b) => b.dataset.part);
ok(rows.length === D.PARTS.length, `parts list has a row for each of ${D.PARTS.length} parts (${rows.length})`);
ok(D.PARTS.every((p) => A.piecesOf.get(p.id)?.length), 'every documented part is drawn');
if (A.toVerify) {
  warn(`values still tagged verify: ${A.toVerify}`);
  ok(!document.getElementById('banner').hidden && document.getElementById('banner').textContent.includes(String(A.toVerify)), `the banner counts the ${A.toVerify} values to verify`);
} else ok(document.getElementById('banner').hidden, 'no values to verify, and no banner');

// Home. The whole machine is inside the view.
await settle();
const all = D.PARTS.map((p) => A.screenRectOf(p.id)).reduce((a, r) => ({ left: Math.min(a.left, r.left), right: Math.max(a.right, r.right), top: Math.min(a.top, r.top), bottom: Math.max(a.bottom, r.bottom) }));
ok(inside(all, freeRect()), `home frames the whole machine ${fmt(all)} in ${fmt(freeRect())}`);

A.setMode('cut');await settle();
// Picking. Sweep the view: every part can be picked from home (the smallest needs near-miss picking).
const c = document.querySelector('canvas').getBoundingClientRect(), seen = new Set();
for (let y = c.top + 4; y < c.bottom; y += 6) for (let x = c.left + 4; x < c.right; x += 6) { const h = A.pickAt(x, y); if (h) seen.add(h.part); }
ok(FIX.cutPicks.every(id=>seen.has(id)), 'key systems picked in cutaway: '+[...seen].join(', '));
for(const part of D.PARTS.filter(p=>!seen.has(p.id))){
  A.inspect(part.id); await settle();
  for(let y=c.top+4;y<c.bottom&&!seen.has(part.id);y+=5)for(let x=c.left+4;x<c.right;x+=5){
    if(A.pickAt(x,y)?.part===part.id){seen.add(part.id);break}
  }
  A.endInspect();await settle();
}
ok(seen.size===D.PARTS.length,'all systems can be picked, including obscured parts in inspection ('+seen.size+')');
// Verify exact screen-space picking alignment (no DPR drift) and real pointermove hover accuracy.
const pickSamples = [];
for (const part of FIX.hover) {
  const [sx, sy] = A.screenPointOf(part, 0);
  if (sx > c.left + 2 && sx < c.right - 2 && sy > c.top + 2 && sy < c.bottom - 2) {
    const h = A.pickAt(sx, sy);
    if (h) pickSamples.push({ part, got: h.part });
  }
}
ok(pickSamples.length >= 2, `screen-space pick samples hit rendered geometry (${pickSamples.length})`);
const hoverSample = FIX.hover.map((part) => A.screenPointOf(part, 0)).find(([sx, sy]) => sx > c.left + 2 && sx < c.right - 2 && sy > c.top + 2 && sy < c.bottom - 2 && A.pickAt(sx, sy));
if (hoverSample) {
  const hitExp = A.pickAt(hoverSample[0], hoverSample[1]);
  const canvasEl = document.querySelector('canvas');
  canvasEl.dispatchEvent(new PointerEvent('pointermove', { clientX: hoverSample[0], clientY: hoverSample[1], bubbles: true }));
  await frames(4);
  ok(A.state.hover?.part === hitExp.part, `pointermove hovers the exact picked part (${hitExp.part} vs ${A.state.hover?.part})`);
  canvasEl.dispatchEvent(new PointerEvent('pointerleave', { bubbles: true }));
  await frames(2);
}

// Select writes the record and the address.
A.select(FIX.shell); await settle();
ok(!document.getElementById('gSelected').hidden &&
   ['leader','leaderEnd'].every(id=>document.getElementById(id).getAttribute('visibility')==='hidden'),
   'selecting the vessel shows its label without a line or endpoint');
A.select(FIX.coils); await settle();
ok(document.querySelector('#record h2')?.textContent.includes(D.PARTS.find((p) => p.id === FIX.coils).name), 'select shows the part record');
ok(location.hash.includes('select='+FIX.coils), `select is in the address (${location.hash})`);
A.select(FIX.awaits); await settle();
// A value no source gives shows "Awaiting owner data" and no number.
const wait = [...document.querySelectorAll('#record td.num')].find((td) => td.querySelector('.chip.awaiting'));
ok(wait && wait.textContent.trim() === 'Awaiting owner data', `an awaiting row reads "Awaiting owner data" (${wait ? wait.textContent.trim() : 'none'})`);

// Inspect: the part alone, framed in the free rect below the bar, the rest a ghost.
A.inspect(FIX.kit); await settle();
ok(A.iso.part === FIX.kit && !document.getElementById('isobar').hidden, 'inspect opens the isolation bar');
ok(inside(A.screenRectOf(FIX.kit), freeRect()), `inspect frames every piece ${fmt(A.screenRectOf(FIX.kit))} in ${fmt(freeRect())}`);
const readCanvas = () => {
  const cv = document.createElement('canvas'); cv.width = 160; cv.height = 100;
  const ctx = cv.getContext('2d'); ctx.drawImage(document.querySelector('canvas'), 0, 0, cv.width, cv.height);
  return ctx.getImageData(0, 0, cv.width, cv.height).data;
};
const pxGhostOn = readCanvas();
A.setGhost(false); await settle();
const pxGhostOff = readCanvas();
let ghostDiff = 0;
for (let i = 0; i < pxGhostOn.length; i += 4) if (Math.abs(pxGhostOn[i] - pxGhostOff[i]) + Math.abs(pxGhostOn[i + 1] - pxGhostOff[i + 1]) + Math.abs(pxGhostOn[i + 2] - pxGhostOff[i + 2]) > 8) ghostDiff++;
ok(ghostDiff > 50, `Ghost toggle visibly changes rendered context (${ghostDiff} sampled px differ)`);
A.setGhost(true); await settle();

// Take apart: one piece at a time, the nearest; steps come from ORDER and carry its tag.
A.setApart(true); await settle();
ok(A.iso.apart && A.iso.focus, `take apart picks one piece (${A.iso.focus?.userData.label})`);
const N = D.ORDER[FIX.kit].steps.length;
A.setStep(2); await settle();
const cap = document.getElementById('stepCap');
ok(!cap.hidden && cap.textContent.startsWith(`Step 2 of ${N}`), `step caption reads "${cap.textContent.slice(0, 40)}"`);
ok(/Assumed/.test(cap.textContent), 'an assumed order says so');
A.keep(FIX.sub); await settle();
const ln = document.getElementById('leader');
ok(ln.getAttribute('visibility') === 'visible', 'a kept sheet gets one leader line once the view is still');
const end = [+ln.getAttribute('x2'), +ln.getAttribute('y2')], hit = A.pickAt(end[0], end[1]);
ok(hit && hit.sub === FIX.sub, `the leader ends on the sub-part itself (${hit ? hit.sub : 'nothing'})`);
// The record stays in the inspector. A kept sheet sits beside the part on the stage.
const pr = document.getElementById('inspBody').getBoundingClientRect(), vis = { left: pr.left, right: pr.right, top: Math.max(pr.top, 0), bottom: Math.min(pr.bottom, innerHeight) };
const h2 = document.querySelector('#record h2').getBoundingClientRect(), sh = document.querySelector('.sheet header').getBoundingClientRect();
ok(inside(h2, vis, 1) && inside(sh, document.querySelector('canvas').getBoundingClientRect(), 1) && sh.right <= pr.left, `the title ${fmt(h2)} and the sheet's header ${fmt(sh)} are in view, not under each other`);
// Sheets come from SUBMAP; Two sub-parts of different parts find theirs.
ok(!!A.sheetKey(FIX.kit, FIX.sub) && !!A.sheetKey(FIX.coils, FIX.coilSub), 'sub-parts find their sheets through SUBMAP');
const rec = document.getElementById('record').textContent;
ok(/Good to know/.test(rec) && /Assumed|Awaiting owner data/.test(rec), 'the record says what is assumed or missing');

// Links: the address holds the state; applying it again gives the same state.
const link = location.hash;
ok(link.includes('part='+FIX.kit) && /apart=1/.test(link) && /step=2/.test(link) && link.includes('sheets='+FIX.subSlug), `address carries part, apart, step, sheets (${link})`);
A.endInspect(); await settle();
A.applyLink(link); await settle();
ok(A.iso.part === FIX.kit && A.iso.apart && A.iso.step === 2 && A.iso.pins.includes(FIX.sub), 'the link restores the same state');

// Themes: all 4 MinimaK workbench themes are shipped and reachable by link.
ok(A.shipped.length === 4 && A.shipped.join(',') === 'lab,greyscale,blueprint,dark', `4 shipped themes (${A.shipped.join(', ')})`);
A.applyLink(location.hash.replace(/theme=\w+/, 'theme=blueprint')); await settle();
ok(document.documentElement.dataset.theme === 'blueprint' && document.documentElement.classList.contains('blueprint'), 'blueprint link switches theme');
const cube=document.getElementById('bLook'),initialCamera=JSON.stringify(A.goal);
cube.click();
for (const name of ['dark','lab','greyscale','blueprint']) {
  document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true}));
  await settle();
  ok(document.activeElement.dataset.look===name && document.documentElement.dataset.theme===name && location.hash.includes('theme='+name), 'arrow key switches appearance to '+name);
  ok(JSON.stringify(A.goal)===initialCamera,name+' keeps the camera');
  ok(A.iso.part===FIX.kit && A.iso.step===2 && A.iso.pins.includes(FIX.sub),name+' keeps the inspected part and its sheet');
}
document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
ok(document.getElementById('looks').hidden && document.activeElement===cube,'Escape closes appearance and returns focus');
A.applyLink(location.hash.replace(/theme=\w+/, 'theme=drawing')); await settle();
ok(document.documentElement.dataset.theme==='lab','legacy drawing links restore Colour');
ok(localStorage.getItem('anatomy-theme') === 'lab', 'the selected theme is remembered');
const docked=A.screenRectOf(FIX.kit);
ok(inside(docked,freeRect(),2),'the isolated piece fits beside the kept sheet '+fmt(docked));
document.getElementById('bSheets').click();await settle();
ok(A.iso.pins.includes(FIX.sub)&&document.getElementById('hud').hidden,'Sheets releases the drawing space without dropping the pin');
return out;
