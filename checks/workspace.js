// The workbench around the model: themes, panes, search, chart, sheets.
await settle();
const by=id=>document.getElementById(id), click=id=>by(id).click(), D=A.docs, N=D.PARTS.length;
ok(document.documentElement.dataset.theme==='lab'&&!A.state.cut&&!A.state.explode,'workbench opens assembled in Colour');
for(const t of ['dark','greyscale','blueprint'])ok(Object.keys(window.PART_ART?.[t]||{}).length===N,'every part has '+t+' thumbnail art');
const visibleArt=q=>{const s=document.querySelector(q);return s?.getBoundingClientRect().width>0&&s.getBBox().height>0&&getComputedStyle(s).visibility==='visible'};
for(const theme of ['greyscale','blueprint','dark','lab']){
 click('bLook');document.querySelector('#looks button[data-look="'+theme+'"]').click();await settle();
 ok(document.documentElement.dataset.theme===theme&&A.linkOf().includes('theme='+theme),'theme menu switches to '+theme);
 ok(visibleArt('.brand .coil-mark')&&visibleArt('#inspBody .winding'),theme+' shows header and overview artwork');
}
const tab=new Image();tab.src=document.querySelector('link[rel=icon]').href;await tab.decode();
ok(tab.naturalWidth>0,'browser tab artwork decodes');
for(const id of ['bSettings','bHelp','tSources']){
 click(id);ok(!by('dialog').open&&by('inspBody').textContent.includes(id==='tSources'?'Sources and scope':'Settings'),id+' opens in the inspector');
}
for(const id of ['bVoice','bHand']){click(id);ok(by('dialog').open&&by('contents').children.length,id+' opens without hardware access');click('closeDialog')}
// Lawson chart: every point is drawn inside the axes and listed with its source.
click('tChart');
const svg=document.querySelector('#inspBody .lawson'),box=svg.viewBox.baseVal,pts=[...svg.querySelectorAll('.pt')];
ok(pts.length===D.LAWSON.points.length&&pts.every(c=>+c.getAttribute('cx')>48&&+c.getAttribute('cx')<box.width&&+c.getAttribute('cy')>10&&+c.getAttribute('cy')<box.height-42),'all '+pts.length+' chart points lie inside the axes');
ok(document.querySelectorAll('#inspBody table tr').length===D.LAWSON.points.length+(D.LAWSON.curve?1:0),'chart values are also listed as a table');
const labels=[...svg.querySelectorAll('text')].map(t=>t.getBoundingClientRect()),sb=svg.getBoundingClientRect();
ok(labels.every(r=>r.left>=sb.left-2&&r.right<=sb.right+2),'chart labels stay inside the drawing');
let clash=0;for(let i=0;i<labels.length;i++)for(let j=i+1;j<labels.length;j++)if(meets(labels[i],labels[j]))clash++;
ok(!clash,'chart labels do not overlap ('+clash+')');
click('tRun');
ok(document.querySelectorAll('.machine-run > li').length===D.PAGE.run.steps.length,'guide lists every stage');
ok(!D.PAGE.story||document.querySelectorAll('#inspBody .story li').length===D.PAGE.story.length,'the story lists every date');
ok(!D.PAGE.claims||document.querySelector('#inspBody .claims')?.children.length===D.PAGE.claims.rows.length,'company claims stand in their own box');
by('inspBody').querySelector('.actions button:last-child').click();await settle();
ok(A.iso.part===D.PAGE.run.inspect[1]&&by('record').isConnected,'guide opens the inspected part');
A.endInspect();A.select(null);await settle();
click('bFind');by('search').value=FIX.search[0];by('search').dispatchEvent(new Event('input'));
ok(document.querySelector('[data-part='+FIX.search[1]+']'),'component search finds '+FIX.search[1]);
by('search').value='';by('search').dispatchEvent(new Event('input'));
by('compFilter').value=FIX.filter[0];by('compFilter').dispatchEvent(new Event('change'));
const row=document.querySelector('[data-part='+FIX.filter[1]+']');
ok(document.querySelectorAll('#list .tg').length===1&&row,'group filter limits the tree');
row.querySelector('.eye').click();await settle();
ok(A.linkOf().includes('hide='+FIX.filter[1])&&!A.piecesOf.get(FIX.filter[1]).some(p=>p.children.some(m=>m.visible)),'visibility toggles affect the model and link');
document.querySelector('[data-part='+FIX.filter[1]+'] .eye').click();by('compFilter').value='';by('compFilter').dispatchEvent(new Event('change'));
click('bViews');document.querySelector('button[data-view=front]').click();await settle();
ok(A.goal.el===0&&A.goal.az===-90,'camera dock sets a front view');
click('bHome');click('bPanels');await settle();
ok(!by('openInsp').hidden,'inspector can be folded');click('openInsp');await settle();
// The study tables: catch the file instead of saving it.
let blob;const make=URL.createObjectURL,press=HTMLAnchorElement.prototype.click;
URL.createObjectURL=b=>{blob=b;return make.call(URL,b)};HTMLAnchorElement.prototype.click=function(){};
click('tsDocs');URL.createObjectURL=make;HTMLAnchorElement.prototype.click=press;
const doc=blob?await blob.text():'';
ok(doc.includes('Reference only')&&D.PARTS.every(p=>doc.includes(p.name.replace('&','&amp;')))&&D.SOURCES.every(s=>doc.includes(s.id+' · ')),'study tables hold every part and source, marked Reference only');
// Sheets
A.inspect(FIX.kit,A.piecesOf.get(FIX.kit)[0]);const subs=[...new Set(A.piecesOf.get(FIX.kit)[0].children.map(m=>m.userData.sub))];
A.keep(subs[0]);A.keep(subs[1]);await settle();
ok(by('nSheets').textContent==='2','two sheets can be kept');
click('bFoldAll');ok(!!document.querySelector('.sheet.folded'),'sheets fold');click('bFoldAll');
click('bCloseAll');ok(!A.iso.pins.length,'all sheets close');
A.endInspect();A.select(null);await settle();
return out;
