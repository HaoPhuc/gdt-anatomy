// The Esc ladder, one rung at a time. The driver presses the key before each call.
const rungs=[["A.iso.step == null && A.iso.apart","Esc 1 leaves the step, stays apart"],["!A.iso.apart && A.iso.focus","Esc 2 puts it back together, keeps the piece"],["!A.iso.focus && A.iso.part","Esc 3 shows every piece again"],["!A.iso.part && A.state.select===FIX.kit","Esc 4 leaves inspect, part still selected"],["!A.state.select","Esc 5 clears the selection"]];
const i=window.escRung=(window.escRung??-1)+1;
ok(Function('A','FIX','return '+rungs[i][0])(A,FIX),rungs[i][1]);
if(i<3)ok(A.iso.pins.includes(FIX.sub),'Esc never closes a kept sheet');
return out;
