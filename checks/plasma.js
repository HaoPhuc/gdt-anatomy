// The glow is there when it should be, gone when it should not, and keeps its hue in every theme.
const plasma=A.piecesOf.get('plasma')[0].children[0];
A.setMode('explode');await settle();ok(!plasma.visible,'exploding hides the discharge');
A.setMode('cut');A.setPlasma(true);await settle();ok(plasma.visible,'the plasma returns in cutaway');
A.setPlasma(false);await settle();ok(!plasma.visible&&A.linkOf().includes('plasma=0'),'the switch hides it and the link says so');A.setPlasma(true);
A.inspect('plasma');A.setGhost(false);await settle();
const frame=document.createElement('canvas');frame.width=640;frame.height=400;
const ctx=frame.getContext('2d',{willReadFrequently:true});
function checkGlow(theme){
 ctx.drawImage(document.getElementById('canvas'),0,0,640,400);const q=ctx.getImageData(0,0,640,400).data;let pink=0,bright=0;
 for(let i=0;i<q.length;i+=4){const r=q[i],g=q[i+1],b=q[i+2];if(r>120&&r-g>40&&b-g>15)pink++;if(r>200&&b>180&&g>120&&r-g>4)bright++}
 ok(pink>60&&bright>20,theme+' shows pink emission and a pale core ('+pink+', '+bright+')');
}
checkGlow('Colour');
for(const theme of ['greyscale','blueprint','dark','lab']){
 A.setTheme(theme);await settle();
 ok(plasma.visible&&A.iso.part==='plasma'&&document.documentElement.dataset.theme===theme,theme+' keeps the plasma in inspection');
 if(theme==='greyscale'||theme==='lab')checkGlow(theme);
}
return out;
