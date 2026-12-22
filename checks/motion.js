A.inspect(FIX.kit);const t0=performance.now();let n=0,worst=0,last=t0;
while(performance.now()-t0<1500){await frames();const t=performance.now();worst=Math.max(worst,t-last);last=t;n++}
ok(A.iso.part===FIX.kit,'inspect works with motion on');
(n/1.5>=30?m=>out.push('PASS '+m):warn)((n/1.5).toFixed(0)+' fps during the glide, worst frame '+worst.toFixed(0)+' ms');
await settle();return out;
