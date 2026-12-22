// What the shared suites need to know about this machine.
const FIX = {
  coils: 'cellCoils', coilSub: 'Coil pack',          // a many-piece part
  shell: 'centralCell',                              // the vessel the enclosure button hides
  kit: 'nbi', sub: 'Ion source', subSlug: 'ion-source', // a part that comes apart in documented steps
  awaits: 'cellCoils',                               // a part with a value no source gives
  cutPicks: ['plasma', 'cellCoils', 'mirrorCoils', 'nbi'],
  hover: ['cellCoils', 'expanders', 'nbi', 'centralCell'],
  search: ['ion source', 'nbi'], filter: ['field', 'cellCoils'],
};
