document.getElementById('tChart').click();document.getElementById('inspPanel').scrollIntoView();await settle();
const r=document.querySelector('.lawson').getBoundingClientRect();
ok(r.width>200&&r.left>=0&&r.right<=innerWidth,'the chart fits the phone '+fmt(r));
ok(document.documentElement.scrollWidth<=innerWidth,'no sideways scroll with the chart open');
return out;
