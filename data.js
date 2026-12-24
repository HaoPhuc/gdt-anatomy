// Gas Dynamic Trap • public evidence ledger. Geometry is in cm, tables retain source units.
// Tags: S<n> published; measured = read off the 2026 layout figure; derived = arithmetic; assumed = drawing choice;
// awaiting = no public value found. See PLAN-1.md for the read-off method.
(function(root){
 const sources=[
  ['Status 2026','Status of the GDT experiment','Bagryansky, Soldatkina, Meyster et al. · Budker Institute','https://www.cambridge.org/core/product/63C29E5DA8003663254BFAF1D70F21ED/core-reader','2026','Figure 2 gives the layout with a metre scale, table 2 the main parameters. Second-harmonic microwave heating, end plates, limiters, Marshall gun and upgrades. CC BY 4.0.'],
  ['Review 2017','Gas dynamic trap: experimental results and future prospects','Ivanov and Prikhodko · Physics-Uspekhi','https://ufn.ru/ufn17/ufn17_5/ufn175d.pdf','2017','Sections 2.3 and 4 to 6. Vessel, vacuum, wall, plasma parameters, fast ions and vortex confinement.'],
  ['Startup 2016','Electron-cyclotron plasma startup in the GDT experiment','Yakovlev et al. · Budker Institute','https://arxiv.org/abs/1607.01051','2016','Table 1 and figure 1. Plasma radius, gas boxes, arc generator power and the earlier absorber and limiter positions.'],
  ['Axial losses 2019','Axial Plasma Confinement in Gas Dynamic Trap','Soldatkina et al. · Plasma and Fusion Research','https://www.jspf.or.jp/PFR/PDF2019/pfr2019_14-2402006.pdf','2019','Expander tank with a printed 2 m diameter, end plate and the expansion experiments.'],
  ['Poster 2018','Stability and Confinement Studies in the Gas Dynamic Trap','Prikhodko et al. · IAEA Fusion Energy Conference','https://conferences.iaea.org/event/151/contributions/6261/attachments/7016/9646/Poster.pdf','2018','End plate biasing, axial energy loss and temperature with microwave heating.'],
  ['Potential 2021','Evaluation of ambipolar potential barrier in the gas dynamic trap by Doppler spectroscopy','Lizunov, Maximov and Sandomirsky','https://arxiv.org/abs/2111.10573','2021','Gas box used for fuelling, limiter radius mapped to the midplane and limiter bias.'],
  ['Record 2014','Achievement of a record electron temperature for a magnetic mirror device','Bagryansky et al.','https://arxiv.org/abs/1411.6288','2014','Electron temperature with microwave and beam heating at 0.27 T.'],
  ['Institute history','Science First Hand, special issue on 60 years of the Budker Institute','Budker Institute of Nuclear Physics','https://press.inp.nsk.su/images/60years/086-099-eng.pdf','2018','First plasma and construction dates.'],
  ['Lawson data','Continuing progress toward fusion energy breakeven and gain as measured against the Lawson criteria','Wurzel and Hsu','https://arxiv.org/abs/2505.03834','2025','Table II. Temperatures, densities, confinement times and triple products for GDT and the comparison machines.'],
  ['Mirror review 2012','Magnetic mirrors: history, results, and future prospects, Problems of Atomic Science and Technology 6(82)','Beklemishev, Burdakov, Ivanov and Kruglyakov · Budker Institute','https://vant.kipt.kharkov.ua/ARTICLE/VANT_2012_6/article_2012_6_8.pdf','2012','Origin of the gas dynamic trap idea.'],
  ['Control system 2025','Gas-dynamic trap: control system and diagnostic complex (in Russian), Preprint 2025-08','Soldatkina, Bagryansky, Gospodchikov et al. · Budker Institute','https://binp-websrv4.inp.nsk.su/images/preprint/%D0%9A%D0%BE%D0%BC%D0%BF%D0%BB%D0%B5%D0%BA%D1%81_%D0%93%D0%94%D0%9B_2025-08_compr.pdf','2025','Pages 3 to 9 and 17 to 19. Coil groups and their circuits, coil drawing in figure 1.2, coil currents in figure 1.3, START-5M injectors and beam aim.'],
  ['Ring electrodes 2018','Experiments on additional stabilization of plasma at ECR heating in GDT, 45th Zvenigorod conference','Yakovlev et al.','https://www.fpl.gpi.ru/Zvenigorod/XLV/Mu/en/AJ-Yakovlev_e.docx','2018','End electrodes made of concentric rings on insulators, each with its own bias.'],
  ['Microwaves 2024','First results of experiments by the new method of ECR plasma heating on the GDT, 51st Zvenigorod conference','Solomakhin et al.','https://www.fpl.gpi.ru/Zvenigorod/LI/Mu/en/AY-Solomakhin_e.pdf','2024','Second-harmonic heating: gyrotron power, launch angle and resonance field.'],

 ];
 const SOURCES=sources.map(([short,title,who,url,date,gives],i)=>({id:'S'+(i+1),short,title,who,url,date,gives,accessed:'2026-12-22'}));
 const GROUPS=[{id:'core',name:'Plasma'},{id:'field',name:'Magnet system'},{id:'vac',name:'Vessel and ends'},{id:'heat',name:'Heating and fuelling'}];
 const PARTS=[],SUBMAP={},SUBDOCS={};
 const a='assumed',u='awaiting',m='measured',d='derived';
 function part(id,name,group,count,color,what,specs,know,basis=a){
  const p={id,name,group,count,color,what,specs,know,basis,connects:[]};PARTS.push(p);return p;
 }
 function sheet(id,sub,rows,note,key=id+'|'+sub){
  SUBMAP[id+'|'+sub]=key;SUBDOCS[key]={title:sub,rows,note};
 }
 part('plasma','Confined plasma','core',1,'#d65fc4','Deuterium plasma fills the space between the two mirrors. A warm, dense background holds a second population of fast ions that bounce between turning points and make most of the fusion reactions.',[
  ['Plasma radius at the midplane','15 cm','S3'],['Electron temperature, beams only','Up to 250 eV','S2'],['Record electron temperature, 2014','660 ± 50 eV on average, above 900 eV in a few shots','S7'],
  ['Fast ion mean energy','About 10 keV','S2'],['Highest local beta','0.6','S2'],['Neutron yield per shot',null,u]
 ],'The record temperature used a lower midplane field of 0.27 T and extra microwave power. It lasted for a short part of the shot. The glow in the model follows the field lines in the published layout. Its colour and brightness are illustrative.','spec');
 sheet('plasma','Deuterium plasma',[['Fuel','Deuterium','S1'],['Ion turning points','About 1.7 to 1.9 m from the midplane',['S1','S2']],['Width at the end plates','Wide, because the field is weak there','S1'],['Glow','Illustrative',a]],'The plasma column narrows where the field is strong and widens where it is weak. That is why it looks pinched at both mirrors.');
 part('cellCoils','Solenoid and cone coils','field',12,'#c77440','Ten coils in series make the long, even field of the central cell. One more coil sits around each cone and raises the field towards the mirror.',[
  ['Coils','12: 10 solenoid and 2 cone coils','S11'],['Field at the midplane','0.35 T','S1'],['Peak solenoid current','About 24 kA',m],['Outer radius','61 to 67 cm, 38.5 cm at the cones',m],['Conductor and number of turns',null,u]
 ],'The 2026 table gives 0.35 T at the midplane. The 2025 report by the same group gives 0.33 T as the standard setting. Coil sizes and currents were read from drawings and plots in the 2025 report.','spec').pieces=Object.fromEntries([['West',[0.30,0.92,1.51,2.11,2.65,3.11]],['East',[0.28,0.89,1.48,2.08,2.62,3.09]]].flatMap(([side,xs])=>xs.map((x,i)=>[side+' · '+x.toFixed(2)+' m',
  [['Family',i===5?'Cone coil':i===2?'Solenoid, switchable double coil':'Solenoid','S11'],['Radius, inner to outer',i===5?'27 to 38.5 cm':'57 to '+[61,62.5,66,64.5,67][i]+' cm',m],['Axial width',[5,5,9,18,18,15.5][i]+' cm',m]]])));
 sheet('cellCoils','Coil pack',[['Power source','Capacitor banks, 0.66 F in total','S11'],['Solenoid circuit','10 coils in series','S11'],['Winding lines shown','Illustrative',a]],'The coils are pulsed. The solenoid field stays within 1% while the experiment runs.');
 sheet('cellCoils','Mounting feet',[['Shape','Illustrative',a]],'The coils push on each other when current flows, so they need stiff supports. The real supports are not published.');
 const mc=part('mirrorCoils','Mirror coils','field',2,'#b8552f','A small, strong coil at each end squeezes the field to more than thirty times its midplane value. Most of the warm ions are reflected on the way in, as in a bottle with two narrow necks. The fast ions turn back earlier, where the field is only about twice the midplane value.',[
  ['Field in the mirror','12 T','S1'],['Mirror ratio','35','S1'],['Assemblies','2, each with an outer and an inner winding','S11'],['Outer winding','11 to 22 cm in radius',m],['Inner winding','4.5 to 7.5 cm in radius',m],['Conductor and cooling',null,u]
 ],'The mirror ratio is the field in the mirror divided by the field at the midplane. The outer windings alone reach a ratio of 20. Earlier papers give other values, up to 15 T, for other years and settings.','spec');
 mc.pieces={'West':[['Centre','3.52 m west',m],['Peak outer current','About 21 kA',m]],'East':[['Centre','3.49 m east',m],['Peak outer current','About 22 kA',m]]};
 sheet('mirrorCoils','Outer winding',[['Role','Slow coil, separate supply at each end','S11'],['Pulse','About 38 ms',m]],'The slow winding builds the first part of the mirror field.');
 sheet('mirrorCoils','Inner winding',[['Role','Fast coil, both ends in series','S11'],['Peak current','About 9 kA',m],['Pulse','About 24 ms',m]],'The fast winding adds a short pulse on top and brings the mirror to full field.');
 sheet('mirrorCoils','Support case',[['Shape and material','Illustrative',a]],'A field of 12 T presses outwards on the winding with a pressure of about 57 MPa (B²/2μ₀). A strong case is therefore expected, but no public drawing was found.');
 const xc=part('expanderCoils','Expander coils','field',6,'#cf9152','Coils beyond the mirrors correct the field as it spreads into the end tanks.',[
  ['Coils drawn','6: 4 west and 2 east',m],['Exit coils','1 behind each mirror','S11'],['Field from the tank coils on the axis','Up to 0.02 T','S11'],['Currents',null,u]
 ],'The sources disagree on the tank coils. The coil drawing in the 2025 report shows one at each end. The machine layouts from 2025 and 2026 show three west and one east, and the model follows them.','spec');
 xc.pieces=Object.fromEntries([['West · 3.92 m','Exit coil','57 to 60 cm'],['West · 4.32 m','Tank coil','Outer 95 cm'],['West · 5.06 m','Tank coil','115 to 124.5 cm'],['West · 5.97 m','Tank coil','Outer 90 cm'],['East · 3.90 m','Exit coil','57 to 60 cm'],['East · 4.82 m','Tank coil','115 to 124.5 cm']].map(([k,f,r])=>[k,[['Family',f,'S11'],['Radius',r,m]]]));
 sheet('expanderCoils','Coil pack',[['Tank coils','Opposed to the main field','S11'],['Winding lines shown','Illustrative',a]],'The tank coils set how strongly the field lines curve near the end wall.');
 sheet('expanderCoils','Mounting feet',[['Shape','Illustrative',a]],'These brackets are a drawing choice.');

 part('centralCell','Central cell vessel','vac',1,'#8c9db3','The main vacuum vessel is a wide cylinder with a cone at each end. Each cone leads into the narrow throat of a mirror coil.',[
  ['Vessel diameter','About 1 m','S2'],['Distance between mirrors','7 m','S1'],['Straight cylinder','5.3 m',m],['Vacuum volume, whole machine','15 m³','S2'],['Throat bore drawn','7 cm, weak evidence',m],['Wall thickness and material',null,u]
 ],'Texts often call the central cell 7 m long. That is the distance between the mirrors. The straight cylinder in the layout is shorter because the cones take up the rest.','spec');
 sheet('centralCell','Cylinder',[['Inner surface','Stainless steel panels coated with titanium','S2'],['Titanium source','Electric arc evaporators, fired before shots','S2'],['Wall shown','10 mm',a],['Small ports, rings and bolts','Illustrative',a]],'Fresh titanium absorbs hydrogen gas. This raised the lifetime of the fast ions against charge exchange from 1 to 10 ms.');
 sheet('centralCell','End cones',[['Length','About 65 cm',m],['Flange details','Illustrative',a]],'The cones follow the plasma as the field squeezes it towards the mirror.');
 sheet('centralCell','Port ducts',[['Direction','45° to the axis','S3'],['Bore drawn','29 cm',m],['Rings and bolts','Illustrative',a]],'Beams enter through the western ducts. What passes through the plasma leaves through the eastern ones.');
 const ex=part('expanders','Expander tanks','vac',2,'#7189a6','Plasma that escapes through a mirror spreads out in a large tank. The field drops, the plasma expands, and the electrons are held back from the cold end wall.',[
  ['Tanks','2','S2'],['Tank diameter, drawing','2 m','S4'],['Tank diameter, text','2.6 m','S2'],['Tank length','About 1.64 m',m],['Wall thickness',null,u]
 ],'The sources disagree on the diameter. A detailed 2019 drawing prints 2 m, and two other drawings scale to the same size, so the model uses 2 m. The 2.6 m in the 2017 review is not explained there.','spec');
 ex.pieces={'West':[['Extent','4.31 to 5.95 m west of the midplane',m]],'East':[['Extent','3.96 to 5.59 m east of the midplane',m]]};
 sheet('expanders','Tank',[['End shape','Rounded',m],['Flanges and ports','Illustrative',a]],'Expansion by a factor of about 40 in field was predicted to be enough to insulate the electrons. Experiments give 30 to 40.');
 sheet('expanders','Neck',[['Outer diameter','61 cm',m],['West neck','Longer than the east neck',m],['Ports, flanges and bolts','Illustrative',a]],'The neck joins the mirror throat to the tank.');
 const ep=part('endPlates','Plasma absorbers','vac',2,'#66788d','Each absorber is an end wall made of concentric rings. The rings sit on insulators, so each can be held at its own voltage.',[
  ['Absorbers','2','S1'],['West diameter','1.48 m',m],['East diameter','0.73 m',m],['Construction','Separately biased concentric rings on insulators','S12'],['Ring count shown','5 and 3',a],['Plate material',null,u]
 ],'The voltage on the outer rings and limiters makes the edge plasma rotate. This sheared rotation keeps the core from drifting to the wall and is called vortex confinement.');
 ep.pieces={'West':[['Position','5.34 m west in 2026, 4.93 m in the 2016 drawing',m]],'East':[['Position','4.45 m east, with an opening for the arc generator',m]]};
 sheet('endPlates','Ring sectors',[['Bias in microwave shots','Down to −900 V on the centre','S5'],['Gaps between rings','Illustrative',a]],'Most of the escaping plasma ends on these rings.');
 sheet('endPlates','Insulating mounts',[['Shape and number','Illustrative',a]],'Insulators let each ring keep a separate voltage.');
 part('limiters','Biased limiters','vac',2,'#c98a4a','Two rings touch the edge of the plasma close to the mirrors. A positive voltage on them drives the edge rotation.',[
  ['Limiters','2','S1'],['Position','3.30 m west and 3.26 m east',m],['Radius mapped to the midplane','14 cm','S6'],['Bias in 2021','About 200 V',m],['Hardware size and material',null,u]
 ],'The 2016 drawing places the limiters at the wide end of the cones, about 2.8 m from the midplane. The model follows the 2026 layout. The bias was read from a plot in the 2021 paper.');
 sheet('limiters','Limiter ring',[['Opening drawn','8 cm',m],['Profile','Schematic',a]],'The 14 cm radius describes the field line that touches the limiter, followed back to the midplane. The ring itself is much smaller.');
 const nb=part('nbi','Neutral beam injectors','heat',8,'#5b86b8','Eight injectors fire fast deuterium atoms across the field into the plasma. The atoms become ions there and stay trapped between the mirrors.',[
  ['Injectors','8','S11'],['Total power','5 MW','S1'],['Energy of the atoms','25 keV','S1'],['Pulse','5 ms','S1'],['Type','START-5M','S11'],['Angle to the axis','45°','S11'],['Direction around the axis',null,u]
 ],'A CAD view shows the injectors in stacks on two opposite sides of the vessel. The exact directions are not published, so four per side at 18° and 54° from the horizontal is a drawing choice. Beam power is what the injectors deliver. Part of it passes through the plasma.','spec');
 nb.pieces=Object.fromEntries(['Rear','Front'].flatMap(s=>['54° low','18° low','18° high','54° high'].map(k=>[s+' · '+k,[['Side',s==='Rear'?'+Y, behind the vessel':'−Y, in front of the vessel',a]]])));
 sheet('nbi','Ion source',[['Ion current','Up to 40 A','S11'],['Extraction','4 molybdenum grids over a 200 mm aperture','S11'],['Outer size','50 cm across, 76 cm long',m]],'An arc makes the plasma. Four grids then pull ions out and accelerate them. The grids are curved, so the beam comes to a focus.');
 sheet('nbi','Neutraliser tank',[['Neutralised fraction','73% for hydrogen','S11'],['Outer size','Cone, up to 74 cm across',m]],'Fast ions pick up electrons in a gas tube and become neutral atoms. Only neutral atoms can cross the magnetic field.');
 sheet('nbi','Beam duct',[['Focus','About 200 cm from the grids','S11'],['Aim in the experiment','About 5 cm off the axis','S11'],['Aim in the model','On the axis',a],['Valve plate','Illustrative',a]],'The small offset gives the plasma extra spin in the direction in which the hot ions already turn.');
 const du=part('dumps','Beam dumps','heat',8,'#6d7480','Each beam ends in a receiver on the far side of the vessel. Sensors on it measure how much of the beam crossed the plasma.',[
  ['Dumps','8, one for each injector','S11'],['Position','About 1.1 m east and 1.1 m from the axis',m],['Sensors','13 in a cross pattern on each','S11'],['Material',null,u]
 ],'The difference between the injected and the received power is the power that the plasma captured. In a published example this was 2.77 MW of 4.72 MW.');
 du.pieces=Object.fromEntries(['Rear','Front'].flatMap(s=>['54° low','18° low','18° high','54° high'].map(k=>[s+' · '+k,[['Receives','The injector diagonally opposite','S11']]])));
 sheet('dumps','Dump box',[['Outer size','About 38 cm',m]],'The box closes the eastern beam duct.');
 sheet('dumps','Dump plate',[['Sensor spacing','30 mm','S11'],['Shape','Schematic',a]],'The plate faces the incoming beam.');
 part('ecrh','Microwave launcher','heat',1,'#3f9c98','Microwaves at 54.5 GHz heat the electrons where the magnetic field matches their frequency. This line sends the beam in from the rear at the west end.',[
  ['Frequency','54.5 GHz','S1'],['Power','Up to 0.8 MW','S1'],['Method','Second harmonic, X-mode','S1'],['Launch angle','74° to 84° to the axis','S13'],['Resonance field','0.973 T','S13'],['Position','2.38 m west',m]
 ],'The first microwave system used two gyrotrons and the fundamental frequency, with a launcher at each end. The 2014 temperature record was made with that system. The model shows the newer one.','spec');
 sheet('ecrh','Waveguide',[['Route','Simplified',a],['Tube width drawn','9 cm',m]],'The guide brings microwaves from the gyrotron, a powerful microwave tube outside this view.');
 sheet('ecrh','Mirrors',[['Mirrors','One flat and one focusing, outside the vacuum','S1'],['Holders','Illustrative',a]],'The focusing mirror makes the beam narrow at the plasma.');
 sheet('ecrh','Window flange',[['Place','Between the last two solenoid coils',m],['Size','Illustrative',a]],'The window lets microwaves through and keeps air out.');

 part('gun','Arc plasma generator','heat',1,'#b0713f','An electric arc in the east tank makes the first plasma. It flows along the field through the mirror and fills the central cell, so the neutral beams have a target.',[
  ['Power','1.5 MW','S3'],['Type','Stack of washers around an arc','S3'],['Pulse','About 4 ms, from 0.5 to 4.5 ms of the shot','S7'],['Position','On the axis behind the east absorber',m],['Length drawn','1.1 m',m],['Internal drawing',null,u]
 ],'For recent tests a Marshall gun replaced the arc generator in one expander. It fires a jet of plasma for refuelling and is not drawn here.');
 sheet('gun','Generator body',[['Body diameter','21 cm',m],['Washers and cooling','Illustrative',a]],'The narrow tip faces the plasma through the centre of the absorber.');
 sheet('gun','End flange',[['Diameter','About 70 cm',m],['Bolts','Illustrative',a]],'The flange closes the east tank and carries the generator.');
 const gb=part('gas','Gas boxes','heat',2,'#4f9a8c','A ring-shaped box near each mirror lets deuterium in around the plasma edge. The gas replaces particles that escape through the ends.',[
  ['Gas boxes','2','S3'],['Valves','1 pulsed valve on each box','S3'],['Position','Near the mirror throat','S3'],['Size shown','Illustrative',a],['Gas flow',null,u]
 ],'The box is a collar with small holes that point towards the central cell. The 2026 layout draws a valve at both ends and labels only the east one.');
 gb.pieces={'West':[['Use','Hydrogen as a tracer gas in 2021','S6'],['Valve position','3.40 m west',m]],'East':[['Use','Main deuterium supply in 2021','S6'],['Valve position','3.37 m east',m]]};
 sheet('gas','Gas box',[['Outlet','Ring of small holes','S3'],['Profile','Schematic',a]],'The collar surrounds the plasma without touching it.');
 sheet('gas','Pulsed valve',[['Shape','Schematic',a]],'In the 2016 experiments a 10 ms pulse filled the cell before the plasma started.');
 part('supports','Supports','vac',1,'#5d6b7d','Simple frames carry the vessel, the coils and the tanks.',[
  ['Frame design','Illustrative',a],['Floor level',null,u]
 ],'No public drawing of the support structure was found. The frames show that a long, heavy machine needs even support along its length.');
 sheet('supports','Frames',[['Beams and feet','Illustrative',a]],'The frames keep clear of the lower beam ducts.');
 const JOINS=[
  ['plasma','centralCell','The plasma fills the centre of the vessel and stays away from the wall.','S2'],['plasma','cellCoils','The solenoid field guides the particles along the axis.','S11'],
  ['plasma','mirrorCoils','The strong mirror field reflects most ions back into the cell.','S1'],['plasma','limiters','The limiters touch the plasma edge and set its voltage.','S2'],
  ['plasma','endPlates','Escaping plasma ends on the absorber rings.','S1'],['plasma','nbi','Fast atoms turn into trapped ions inside the plasma.','S1'],
  ['plasma','ecrh','Microwaves heat the electrons at the resonance.','S1'],['plasma','gun','The arc generator makes the starting plasma.','S3'],
  ['plasma','gas','Gas at the edge replaces lost particles.','S6'],['centralCell','cellCoils','The coils surround the vessel with a small gap.',m],
  ['centralCell','mirrorCoils','The vessel narrows to pass through each mirror coil.',m],['centralCell','expanders','The throat opens into the neck of each tank.',m],
  ['centralCell','nbi','Each injector bolts to a western beam duct.',m],['centralCell','dumps','Each dump closes an eastern beam duct.',m],
  ['centralCell','ecrh','The window flange sits on the rear wall.',m],['centralCell','limiters','The limiters sit at the small ends of the cones.',m],
  ['centralCell','gas','A gas box surrounds each throat.','S3'],['centralCell','supports','Frames carry the vessel.',a],
  ['nbi','dumps','A beam that crosses the plasma ends in the opposite dump.','S11'],['expanders','endPlates','Each absorber stands inside its tank.','S1'],
  ['expanders','expanderCoils','The tank coils surround the end tanks.','S11'],['expanders','gun','The generator mounts on the end flange of the east tank.',m],
  ['endPlates','gun','The generator fires through the centre of the east absorber.',m],['expanders','supports','Frames carry the tanks.',a],['cellCoils','supports','Frames carry the coils.',a]
 ].map(([x,y,n,t])=>{for(const p of PARTS)if([x,y].includes(p.id))p.connects.push(p.id===x?y:x);return[x,y,n,[t]]});
 const ORDER={
  nbi:{tag:a,steps:[{subs:['Ion source'],say:'Move the ion source back along the beam'},{subs:['Neutraliser tank'],say:'Separate the neutraliser tank'},{subs:['Beam duct'],say:'Draw the duct away from the vessel port'}]},
  mirrorCoils:{tag:a,steps:[{subs:['Support case'],say:'Slide the case along the axis'},{subs:['Outer winding'],say:'Take off the outer winding'},{subs:['Inner winding'],say:'Expose the small inner winding'}]}
 };
 const GLOSSARY=[['Mirror ratio','The field in the mirror divided by the field at the midplane.'],['Midplane','The plane halfway between the two mirrors.'],['Expander','The region behind a mirror where the field and the plasma spread out.'],['Limiter','A ring that touches the plasma edge and marks its boundary.'],['Solenoid','A coil, or a row of coils, that makes a field along its axis.'],['Beta','Plasma pressure divided by magnetic pressure.'],['Fast ion','An ion with far more energy than the background plasma.'],['Neutral beam','A stream of fast atoms without charge, so the field does not bend it.'],['Gyrotron','A tube that makes powerful microwaves.'],['Second harmonic','Twice the frequency at which electrons circle the field.'],['Vortex confinement','Sheared rotation of the plasma edge that keeps the core centred.'],['Deuterium','Heavy hydrogen with one neutron.']].map(([term,def])=>({id:term.toLowerCase().replace(/ /g,'-'),term,def,match:new RegExp('\\b'+term+'s?\\b','i')}));
 const NOT_DRAWN=[['Diagnostics','Lasers, detectors, probes and spectrometers would hide the machine. The 2026 paper shows where they sit.','S1'],['Diagnostic beam and scattering gyrotron','These serve measurements and do not heat the plasma.','S1'],['Marshall gun','It replaced the arc generator for a few tests.','S1'],['Vacuum pumps','Three turbomolecular pumps with two dry backing pumps. Their positions were not found.','S11'],['Capacitor banks, gyrotron and cables','They stand outside the machine.','S11'],['Titanium evaporators','They are part of the inner wall. Their positions are not published.','S2']];
 const PAGE={
  id:'gdt',name:'GDT',title:'Gas Dynamic Trap study model',kind:'Magnetic mirror · Novosibirsk',maker:'Budker Institute of Nuclear Physics',
  intro:'The Gas Dynamic Trap confines deuterium plasma in a straight field with a strong magnetic mirror at each end. Fast ions from eight neutral beams bounce between the mirrors.',introRefs:['S1','S2'],
  scope:'Positions along the axis come from a published layout with a metre scale. Coil radii come from a drawing by the operator. Flanges, supports, wall thickness and the beam directions around the axis are illustrative. This model is not suitable for engineering use.',
  home:{az:-62,el:22},
  help:[['Turn and zoom','Drag to turn. Scroll or pinch to zoom. Right-drag to move the view.'],['See inside','Use Cutaway to remove the front half. The plasma then becomes visible.'],['Take apart','Use Explode for the whole machine. Double-click a part to inspect it alone.'],['Read the evidence','Every value has a label. S numbers open the source. Measured means read from a figure.']],
  turn:{nbi:-40,dumps:-40,ecrh:60},
  pathView:{label:'Along the plasma',az:-90,el:6,show:['plasma','limiters','endPlates','gun','mirrorCoils'],frame:['plasma','endPlates','gun'],pad:1.1,hint:'West is left. The plasma narrows at both mirrors and widens in the tanks.'},
  run:{title:'One shot, step by step',lead:'A shot lasts about ten milliseconds.',steps:[
   ['Charge and pulse the magnets','Capacitor banks drive the solenoid first. The mirror coils reach their peak just as the plasma needs them.',['cellCoils','mirrorCoils'],['S11']],
   ['Make a starting plasma','The arc generator in the east tank sends plasma through the mirror into the central cell.',['gun','plasma'],['S3']],
   ['Fire the neutral beams','Eight beams inject 25 keV deuterium atoms for 5 ms. Trapped ions bounce between two turning points.',['nbi','plasma'],['S1']],
   ['Heat the electrons','Microwaves at 54.5 GHz add energy to the electrons near the west end.',['ecrh'],['S1']],
   ['Hold the plasma steady','Voltage on the limiters and absorber rings makes the edge rotate, which keeps the core centred.',['limiters','endPlates'],['S2','S12']],
   ['Let the losses spread out','Plasma that leaks through the mirrors expands in the tanks before it lands on the absorbers.',['expanders','endPlates'],['S2','S4']]],
   inspect:['Inspect an injector','nbi']},
  story:[['1979','Mirnov and Ryutov propose a gas dynamic trap: a long mirror machine from which plasma leaks like gas through a small hole.',['S10']],['1985','First plasma at the end of the year. The same source gives 1986 for construction.',['S8']],['2014','Beams and microwaves together reach an average electron temperature of 660 eV in a series of shots.',['S7']],['2018','Rings with separate voltages keep the heated plasma stable for up to 2.5 ms.',['S12']],['2024–2026','New second-harmonic microwave heating, better diagnostics and tests of a plasma gun for refuelling. A larger successor, GDMT, is being designed.',['S1']]],
  figureRefs:['S1'],
  figures:[['mirrorCoils','Field in the mirror','Mirror field'],['mirrorCoils','Mirror ratio','Mirror ratio'],['centralCell','Distance between mirrors','Between mirrors'],['nbi','Total power','Beam power']],
  materials:[['copper','Coil windings'],['blue','Vessel and tanks'],['steel','Flanges and frames'],['graphite','Plasma-facing plates'],['teal','Microwave and gas'],['plasma','Plasma']]
 };
 const LAWSON={
  lead:'A power plant needs hot, dense plasma that keeps its heat. The chart combines the three in one number, the triple product.',
  t:[.1,100],n:[1e14,1e23],
  curve:{name:'Ignition line, D-T',label:['D-T ignition',20,2.2e22],what:'Our own calculation. Lowest at 3.0 × 10²¹ near 14 keV',tag:d,points:[[4.6,3.64e22],[5,1.64e22],[6,7.55e21],[7,5.26e21],[8,4.24e21],[10,3.35e21],[12,3.04e21],[14,2.95e21],[17,3.04e21],[20,3.28e21],[25,3.9e21],[30,4.74e21],[40,7.03e21],[50,1.02e22],[70,1.94e22],[100,4.22e22]]},
  points:[
   {name:'GDT',what:'2018, average of repeated shots',t:.45,n:3.0e15,tag:'S9',kind:'own'},
   {name:'TMX-U',what:'1984, earlier US mirror machine',t:.15,n:3.0e14,tag:'S9',kind:'ref'},
   {name:'W7-X',what:'2017, stellarator',t:3.5,n:6.2e19,tag:'S9',kind:'ref'},
   {name:'JET',what:'1991, tokamak',t:18.6,n:6.1e20,tag:'S9',kind:'ref',at:[-9,4,'end']},
   {name:'TFTR',what:'1995, tokamak',t:43,n:7.9e20,tag:'S9',kind:'ref',at:[0,16,'middle']}],
  notes:[
   ['GDT in 2018: ion temperature 0.45 keV, density 1.1 × 10¹⁹ m⁻³ and energy confinement time 0.6 ms. The ion temperature was assumed equal to the electron temperature.',['S9']],
   ['This point describes only the warm background plasma. The fast ions, with a mean energy near 10 keV, are left out. They cause most of the fusion reactions in GDT.',['S2','S9']],
   ['The 2014 temperature record is not plotted, because that paper gives no energy confinement time.',['S7']],
   ['GDT studies the physics of mirrors and of neutron sources. It was not built to reach ignition.',['S2']]]
 };
 // Install view: separable joints that are drawn. Kit rows are [item, part, sub-part, drawn quantity].
 const seal=['Seal','Seal type, material and replacement criteria'],bolts=['Fasteners','Thread, grade and torque'],leak=['Acceptance','Leak test and acceptance criteria'];
 const INSTALL={status:'Reference only',rev:'Study R1',date:'2026-12-24',config:'GDT study model',
  note:'The joints are illustrative. Sources show where the parts meet, but not how they are fastened. Use these sheets to identify model parts. They are no installation instructions.',
  groups:[
   {id:'beam',part:'nbi',name:'Beam injectors',size:'Beam duct flange',joint:'injector to vessel',ends:['Western port duct of the central cell','Valve plate of the beam duct'],tag:a,note:'Each injector meets one western port duct. The flange and its bolts are drawing choices.',
    kit:[['Beam duct with valve plate','nbi','Beam duct',1],['Flange bolts','centralCell','Port ducts',16]],gaps:[seal,bolts,['Valve','Valve type and interlock'],['Alignment','Beam alignment procedure and tolerance'],leak]},
   {id:'dump',part:'dumps',name:'Beam dumps',size:'Dump flange',joint:'dump to vessel',ends:['Eastern port duct of the central cell','Dump box'],tag:a,note:'Each dump closes one eastern port duct. The flange and its bolts are drawing choices.',
    kit:[['Dump box','dumps','Dump box',1],['Dump plate','dumps','Dump plate',1],['Flange bolts','centralCell','Port ducts',16]],gaps:[seal,bolts,['Sensors','Sensor connections and cable route'],leak]},
   {id:'tank',part:'expanders',name:'Expander tanks',size:'Neck flange',joint:'tank to mirror throat',ends:['Throat of the central cell','Neck of the expander tank'],tag:a,note:'The neck joins the throat behind the mirror coil. The flange and its bolts are drawing choices.',
    kit:[['Neck','expanders','Neck',1],['Flange bolts','expanders','Neck',12]],gaps:[seal,bolts,['Lifting','Mass and lifting points of the tank'],leak]},
   {id:'arc',part:'gun',name:'Arc plasma generator',size:'End flange',joint:'Generator to east tank',ends:['Outer end of the east tank','End flange of the generator'],tag:a,note:'The end flange carries the generator and closes the tank. Its bolts are a drawing choice.',
    kit:[['Generator body','gun','Generator body',1],['End flange','gun','End flange',1],['Flange bolts','gun','End flange',20]],gaps:[seal,bolts,['Supplies','Gas, cooling and electrical connections'],leak]},
   {id:'window',part:'ecrh',name:'Microwave launcher',size:'Window flange',joint:'Window to vessel',ends:['Rear wall of the central cell','Window flange'],tag:a,note:'The window lets microwaves in and keeps air out. The flange and its bolts are drawing choices.',
    kit:[['Window flange','ecrh','Window flange',1],['Flange bolts','ecrh','Window flange',12]],gaps:[['Window','Window material and thickness'],seal,bolts,leak]}]};
 root.MACHINE_DOCS={INSTALL,SOURCES,GROUPS,PARTS,JOINS,ORDER,SUBMAP,SUBDOCS,GLOSSARY,NOT_DRAWN,PAGE,LAWSON,VESSEL_VIEW:{label:'Vessel',parts:['centralCell']}};
})(globalThis);
