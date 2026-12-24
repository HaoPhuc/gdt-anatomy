// GDT geometry against the values in data.js and PLAN-1.md: counts, sizes, clear beam paths and parts that do not cut into each other.
import {createRequire} from 'node:module';
import '../machine.js';
import '../data.js';
const T=createRequire(import.meta.url)('../vendor/three.min.js');
const mat=new T.MeshBasicMaterial({side:T.DoubleSide}),make=g=>new T.Mesh(g,mat);
make.instanced=(g,t,mm)=>{const mesh=new T.InstancedMesh(g,mat,mm.length);mm.forEach((m,j)=>mesh.setMatrixAt(j,m));return mesh};
const {pieces,root}=MachineGeometry.build(T,make),D=MachineGeometry.D,docs=MACHINE_DOCS;
root.updateMatrixWorld(true);
let n=0;
const check=(ok,label)=>{console.log((ok?'PASS ':'FAIL ')+label);if(!ok)process.exitCode=1;n++};
const V=(...q)=>new T.Vector3(...q),near=(a,b,e=.15)=>Math.abs(a-b)<=e;
const of=id=>pieces.filter(p=>p.userData.part===id),meshes=pieces.flatMap(p=>p.children);
const ref=(p,name)=>p.children.filter(m=>m.userData.ref===name);
const box=list=>list.reduce((b,m)=>b.union(new T.Box3().setFromObject(m,true)),new T.Box3());
const world=m=>{const p=m.geometry.attributes.position,out=[];if(m.isInstancedMesh)return out;for(let i=0;i<p.count;i++)out.push(V().fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld));return out};

check(docs.PARTS.every(p=>of(p.id).length===p.count),'each part has the published number of pieces');
check(docs.PARTS.every(p=>Object.keys(p.pieces||{}).every(k=>of(p.id).some(q=>q.userData.label===k))),'every piece record has its drawn piece');
check(meshes.every(m=>docs.SUBMAP[m.parent.userData.part+'|'+m.userData.sub]),'every mesh has a sheet');
check(Object.keys(docs.SUBMAP).every(k=>meshes.some(m=>m.parent.userData.part+'|'+m.userData.sub===k)),'every sheet has a mesh');
check(meshes.every(m=>world(m).every(v=>isFinite(v.x+v.y+v.z))),'no broken vertices');
// Outward faces: the signed volume of every solid is positive.
const volume=g=>{const p=g.attributes.position,ix=g.index,a=V(),b=V(),c=V();let v=0;for(let i=0;i<(ix?ix.count:p.count);i+=3){const k=j=>ix?ix.getX(i+j):i+j;v+=a.fromBufferAttribute(p,k(0)).dot(b.fromBufferAttribute(p,k(1)).cross(c.fromBufferAttribute(p,k(2))))/6}return v};
const inside=meshes.filter(m=>volume(m.geometry)<=0);
check(!inside.length,'all solids face outward'+(inside.length?': '+inside.map(m=>m.parent.userData.part+'|'+m.userData.sub).join(', '):''));

// Coils against the drawing values that data.js shows.
const coilOk=(p,[x,r,w,ri])=>{const b=box(ref(p,'coil')),inner=Math.min(...ref(p,'coil').flatMap(world).map(v=>Math.hypot(v.y,v.z)));
  return near((b.min.x+b.max.x)/2,x)&&near(b.max.x-b.min.x,w)&&near(b.max.z,r,.3)&&near(inner,ri,.3)};
for(const id of ['cellCoils','expanderCoils'])check([...D[id].west,...D[id].east].every((c,i)=>coilOk(of(id)[i],c)),id+' keep their position, width and radii');
check(of('cellCoils').every(p=>{const rows=docs.PARTS.find(q=>q.id==='cellCoils').pieces[p.userData.label],b=box(ref(p,'coil'));return rows[1][1].includes('to '+Math.round(b.max.z*2)/2+' cm')&&near(b.max.x-b.min.x,parseFloat(rows[2][1]))}),'coil records match the drawn coils');
check(of('mirrorCoils').every((p,i)=>{const b=box(ref(p,'outer')),c=box(ref(p,'inner'));return near(b.max.z,22,.3)&&near(c.max.z,7.5,.3)&&near((b.min.x+b.max.x)/2,[-352,349][i])}),'mirror windings keep their radii and centres');
check(near(D.mirror.east-D.mirror.west,700,3),'the mirrors stand 7 m apart');
check(near(box(ref(of('centralCell')[0],'cylinder')).max.z,50,.3),'the central vessel is 1 m across');
check(of('expanders').every((p,i)=>near(box(ref(p,'tank-'+['west','east'][i])).max.z,100,.3)),'the end tanks are 2 m across');

// Values that the page shows as text, read back from data.js and compared with the drawn mesh.
const row=(id,label,piece)=>{const p=docs.PARTS.find(q=>q.id===id),r=(piece?p.pieces[piece]:p.specs).find(q=>q[0]===label);return (r[1].match(/[\d.]+/g)||[]).map(Number)};
const span=(id,i,name)=>{const b=box(name?ref(of(id)[i],name):of(id)[i].children);return {b,mid:(b.min.x+b.max.x)/2,r:b.max.z}};
const limits=row('limiters','Position'),west=span('limiters',0),east=span('limiters',1);
check(near(-west.mid,limits[0]*100,1)&&near(east.mid,limits[1]*100,1),'limiters stand where the record says');
['West','East'].forEach((side,i)=>{const k=i?1:-1,s=side.toLowerCase(),plate=span('endPlates',i,'plate-'+s),[a,b]=row('expanders','Extent',side),t=span('expanders',i,'tank-'+s).b,near0=k>0?t.min.x:-t.max.x,far=k>0?t.max.x:-t.min.x;
  check(near(k*plate.mid,row('endPlates','Position',side)[0]*100,1.5)&&near(2*plate.r,row('endPlates',side+' diameter')[0]*100,1.5),side+' absorber keeps its position and diameter');
  check(near(near0,a*100,1.5)&&near(far,b*100,1.5),side+' tank keeps its extent');
  check(near(k*span('gas',i,'valve-'+s).mid,row('gas','Valve position',side)[0]*100,1),side+' gas valve keeps its position')});
check(near(2*span('gun',0,'gunFlange').r,70,1.5)&&near(box(of('gun')[0].children).min.x,D.gun.tip[0],.5),'the arc generator keeps its tip and flange');
check(near(box(ref(of('ecrh')[0],'window')).getCenter(V()).x,-row('ecrh','Position')[0]*100,1),'the microwave window keeps its position');

// Install: every joint belongs to a drawn part, every kit item to a drawn sub-part, and bolt counts are the drawn ones.
const boltsOf={beam:'beam',dump:'beam',tank:'neck',arc:'gun',window:'window'};
for(const g of docs.INSTALL.groups){
  check(of(g.part).length>0&&g.kit.every(([,p,s])=>of(p).some(q=>q.children.some(m=>m.userData.sub===s))),'Install '+g.id+' lists drawn components');
  check(g.kit.filter(k=>/bolts/.test(k[0])).every(k=>k[3]===D.bolts[boltsOf[g.id]])&&g.gaps.length>2,'Install '+g.id+' counts the drawn bolts and names its gaps');
}

// Paths that must be open.
const hits=(skip,from,dir,far)=>new T.Raycaster(from,dir.clone().normalize(),0,far).intersectObjects(pieces.filter(p=>!skip.includes(p.userData.part)),true);
const axis=hits(['plasma'],V(D.gun.tip[0]-1,0,0),V(-1,0,0),2000);
check(axis.length&&axis[0].object.parent.userData.part==='endPlates'&&near(axis[0].point.x,D.plates.west.x,2),'the axis is open from the arc generator to the west absorber');
for(const q of [0,90,180,270]){const a=q*Math.PI/180,r=2.4;check(!hits(['plasma','endPlates','gun'],V(430,r*Math.cos(a),r*Math.sin(a)),V(-1,0,0),940).length,'a plasma tube of 2.4 cm passes both mirrors at '+q+'°')}
const B=D.beam;
of('nbi').forEach((p,i)=>{const dir=V(-1,0,0).applyQuaternion(p.getWorldQuaternion(new T.Quaternion())),from=dir.clone().multiplyScalar(-(B.source[0]-1));
  const h=hits(['plasma'],from,dir,800),stop=h[0]?.object;
  check(stop?.userData.sub==='Dump plate'&&h[0].distance>300,'beam '+p.userData.label+' reaches a dump plate');
  check(stop?.parent.userData.label&&near(h[0].point.x,B.plate*Math.sin(B.angle*Math.PI/180),2)&&h[0].point.y*from.y<0,'and that dump is diagonally opposite')});
const E=D.ecrh,path=hits(['plasma'],V(E.x,66,0),V(0,-1,0),66);
check(path.length>0&&path.every(h=>h.object.userData.sub==='Window flange'),'microwaves cross only the window on their way to the axis');

// Coil packs are plain rings, so any vertex of another part inside one is a real clash.
const rings=[...D.cellCoils.west,...D.cellCoils.east,...D.expanderCoils.west,...D.expanderCoils.east];
for(const id of ['centralCell','nbi','dumps','ecrh','expanders','mirrorCoils','supports','gas']){
  const bad=new Set();for(const p of of(id))for(const m of p.children)for(const v of world(m)){const r=Math.hypot(v.y,v.z);for(const [x,ro,w,ri] of rings)if(Math.abs(v.x-x)<w/2-.3&&r>ri+.3&&r<ro-.6)bad.add((p.userData.label||'')+' '+m.userData.sub+' in coil '+x)}
  check(!bad.size,id+' clears every coil'+(bad.size?': '+[...bad].slice(0,8).join('; '):''));
}
// Beam lines against each other: vertices of one inside the bounding cylinder of the next.
const heads=['nbi','dumps'].flatMap(of),clash=[];
for(const p of heads){const inv=p.matrixWorld.clone().invert(),nbi=p.userData.part==='nbi',seg=nbi?[[B.source[0],B.source[1],B.source[2]],[B.tank[0],B.tank[1],B.tank[3]]]:[[B.dump[0],B.dump[1],B.dump[2]]];
  for(const q of heads)if(q!==p)for(const m of q.children)if(world(m).some(v=>{const l=v.clone().applyMatrix4(inv);return seg.some(([a,b,r])=>l.x>a+.5&&l.x<b-.5&&Math.hypot(l.y,l.z)<r-1)}))clash.push(p.userData.label+' × '+q.userData.label)}
check(!clash.length,'injectors and dumps clear each other'+(clash.length?': '+[...new Set(clash)].slice(0,6).join('; '):''));
check(box(meshes).min.z>=MachineGeometry.SCALE.floorZ-.01,'nothing stands below the floor');
const tris=meshes.reduce((s,m)=>s+(m.geometry.index?.count||m.geometry.attributes.position.count)/3*(m.count||1),0);
console.log('INFO '+meshes.length+' meshes, '+Math.round(tris/1000)+'k triangles');
console.log(n+' checks completed');
