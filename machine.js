// Gas Dynamic Trap • cm, X along the machine axis with +X = east, Z up, midplane at X = 0.
// Azimuth runs from +Y (rear, away from the default camera) towards +Z.
// "layout" = PLAN-1.md, read off the 2026 layout figure (about ±3 cm). "coil drawing" = read off the 2025 preprint,
// figure 1.2 (±1 cm in radius). "assumed" = drawing choice. Flanges, bolts, ribs, ports, clamps and feet are illustrative.
(function(root){
  const D={
    bolts:{beam:16,neck:12,gun:20,window:12}, // drawn bolts on each separable joint, assumed
    cellCoils:{ // [x, outer r, axial width, inner r]; x from the layout, sections from the coil drawing
      west:[[-30,61,5,57],[-92,62.5,5,57],[-151,66,9,57],[-211,64.5,18,57],[-265,67,18,57],[-311,38.5,15.5,27]],
      east:[[28,61,5,57],[89,62.5,5,57],[148,66,9,57],[208,64.5,18,57],[262,67,18,57],[309,38.5,15.5,27]]},
    expanderCoils:{ // as above; the r 95 and r 90 loops are from the layout, their inner radii assumed
      west:[[-392,60,8,57],[-432,95,6,85],[-506,124.5,8.5,115],[-597,90,5,80]],
      east:[[390,60,8,57],[482,124.5,8.5,115]]},
    mirror:{west:-352,east:349,outer:[11,22,13],inner:[4.5,7.5,6.5], // [inner r, outer r, width], coil drawing
      half:7.6,r:24.6}, // support case half width and radius, assumed
    cell:{west:-267,east:264,r:50,wall:1,step:41.5, // layout, wall assumed
      coneEnd:{west:-334,east:330},coneR:10,throat:3.5,throatWall:.7}, // layout, the throat bore is weak evidence
    neck:{west:[-372,-384,-431],east:[369,381,396],r1:14,r2:30.5}, // layout
    tank:{west:[-595,-431],east:[396,558.5],r:100,corner:45,wall:1.2,outlet:30}, // layout, wall and gun opening assumed
    limiter:{west:-330,east:326,r:4}, // layout
    plates:{west:{x:-534,rings:[[0,13],[14,28],[29,43],[44,58.5],[59.5,74]]}, // position and outer r layout, ring split assumed
      east:{x:445,rings:[[11.5,19.5],[20.5,28.5],[29.5,37]]}},
    gun:{tip:[448,470,8.5],body:[470,558,10.5],flange:[558.7,565,35]}, // layout
    gas:{west:-340,east:337}, // layout
    ecrh:{x:-238,window:8,r:4.5,rise:60,length:112}, // position, tube and slope from the 2026 CAD view, the rest assumed
    beam:{angle:45, // published
      azimuths:[-54,-18,18,54,234,198,162,126], // assumed. Two stacks of four, as in the CAD view. The angles are not published
      bore:14.5,duct:15.3,ends:{west:134,east:135}, // bore and ends layout, wall assumed
      neck:[134,172,18],tank:[175,254,24,37],throat:[254,270,10],source:[270,346,25], // layout, distances along the beam
      dump:[138,178,19],plate:168}, // box layout, plate depth assumed
    rail:{y:16,top:-74,endY:60,endTop:-132},floor:-236 // assumed
  };
  const SCALE={unit:'cm',cmPerUnit:1,floorZ:-236.5,floorR:640,dist:3600,zMax:14};
  const ART={view:[-620,590],axis:[-600,570],coils:[
    ...[...D.cellCoils.west,...D.cellCoils.east].map(([x,r,w])=>[x,w,r]),
    ...['west','east'].map(s=>[D.mirror[s],D.mirror.outer[2],D.mirror.outer[1],1])].sort((a,b)=>a[0]-b[0])};
  // Tube radius follows 15·sqrt(0.35 T / B) with B read off the published axial field, held inside the limiters.
  const GLOW={
    tube:[[-533,68,.3],[-480,43,.32],[-431,23,.38],[-398,13.5,.48],[-378,7,.65],[-362,3.6,.9],[-352,2.56,1],[-342,3,.9],
      [-330,3.7,.8],[-300,6.4,.66],[-250,9.2,.58],[-150,12.3,.52],[0,15,.5],[150,12.3,.52],[250,9.2,.58],[300,6.4,.66],
      [326,3.7,.8],[339,3,.9],[349,2.56,1],[359,3.6,.9],[375,7,.65],[395,13.5,.48],[420,23,.38],[444,33,.34]],
    core:[[-192,.4,0],[-187,3.6,1],[-178,5.4,1.3],[-160,6.8,1.15],[-110,8.2,.85],[0,9,.7],[110,8.2,.85],[160,6.8,1.15],[178,5.4,1.3],[187,3.6,1],[192,.4,0]],
    rim:[.62,.12,.66],mid:[.95,.42,.86],hot:[1,.86,.97],gain:1,coreGain:1};

  function build(THREE,paint){
    const V=(x,y,z)=>new THREE.Vector3(x,y,z),DEG=Math.PI/180;
    const X=V(1,0,0),Y=V(0,1,0),Z=V(0,0,1);
    const rootGroup=new THREE.Group(),pieces=[];
    const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
    const sides=['west','east'],sign={west:-1,east:1},name={west:'West',east:'East'};

    // A basis (columns x, y, z must be right-handed, or faces turn inside out) placed at `o`.
    const basis=(x,y,z,o=V(0,0,0))=>new THREE.Matrix4().makeBasis(x,y,z).setPosition(o);
    function geometry(pos,nor,idx){
      const g=new THREE.BufferGeometry();
      g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
      g.setIndex(idx);return g;
    }
    // Position and normal only, indexed or not, merged into one indexed geometry.
    function merge(list){
      const pos=[],nor=[],idx=[];
      for(const g of list){
        const p=g.attributes.position,n=g.attributes.normal,base=pos.length/3;
        for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(n.getX(i),n.getY(i),n.getZ(i))}
        if(g.index)for(let i=0;i<g.index.count;i++)idx.push(base+g.index.getX(i));
        else for(let i=0;i<p.count;i++)idx.push(base+i);
        g.dispose();
      }
      return geometry(pos,nor,idx);
    }
    // Closed solid of revolution about X from an [x, r] outline in either direction. Partial turns are capped, and
    // shallow bends in the outline are shaded smooth.
    function revolve(outline,start=0,length=360,step=3){
      const area=outline.reduce((s,[x,r],i)=>{const [u,v]=outline[(i+1)%outline.length];return s+x*v-u*r},0);
      const p=area<0?[...outline].reverse():outline,n=p.length,steps=Math.max(2,Math.ceil(length/step));
      const edge=p.map(([x,r],i)=>{const [u,v]=p[(i+1)%n],l=Math.hypot(u-x,v-r);return [(v-r)/l,(x-u)/l]});
      const soft=(a,b)=>a[0]*b[0]+a[1]*b[1]>.9?[(a[0]+b[0])/2,(a[1]+b[1])/2]:null;
      const pos=[],nor=[],ix=[];
      const point=([x,r],[u,v],a)=>{const c=Math.cos(a*DEG),s=Math.sin(a*DEG),l=Math.hypot(u,v);
        pos.push(x,r*c,r*s);nor.push(u/l,v*c/l,v*s/l)};
      for(let j=0;j<n;j++){
        const base=pos.length/3,e=edge[j],n0=soft(edge[(j+n-1)%n],e)||e,n1=soft(e,edge[(j+1)%n])||e;
        for(let k=0;k<=steps;k++){
          const a=start+length*k/steps,b=base+2*k;
          point(p[j],n0,a);point(p[(j+1)%n],n1,a);
          if(k<steps)ix.push(b,b+1,b+2,b+1,b+3,b+2);
        }
      }
      if(length<360)for(const end of [0,1]){
        const base=pos.length/3,a=(start+length*end)*DEG,s=end?1:-1;
        for(const [x,r] of p){pos.push(x,r*Math.cos(a),r*Math.sin(a));nor.push(0,-s*Math.sin(a),s*Math.cos(a))}
        for(const [i,b,c] of THREE.ShapeUtils.triangulateShape(p.map(q=>new THREE.Vector2(...q)),[]))
          ix.push(base+i,base+(end?b:c),base+(end?c:b));
      }
      return geometry(pos,nor,ix);
    }
    const band=(x0,x1,ri,r)=>[[x0,ri],[x1,ri],[x1,r],[x0,r]];
    const rod=(r,x0,x1,y=0,z=0,segments=12)=>new THREE.CylinderGeometry(r,r,x1-x0,segments).rotateZ(-Math.PI/2).translate((x0+x1)/2,y,z);
    const box=(x,y,z,X=0,Y=0,Z=0)=>new THREE.BoxGeometry(x,y,z).translate(X,Y,Z);
    const stud=(r,h,x,y,z)=>new THREE.CylinderGeometry(r,r,h,6).rotateX(Math.PI/2).translate(x,y,z);
    // Flat plates: `slab` is a [y, z] outline extruded along X, `fin` an [x, r] outline standing at one azimuth.
    function extrude(points,depth,holes=[]){
      const s=new THREE.Shape(points.map(q=>new THREE.Vector2(...q)));
      for(const [x,y,r] of holes)s.holes.push(new THREE.Path().absarc(x,y,r,0,Math.PI*2,true));
      return new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:false,curveSegments:8});
    }
    const slab=(points,x0,x1,holes)=>extrude(points,x1-x0,holes).applyMatrix4(basis(Y,Z,X,V(x0,0,0)));
    const fin=(points,t,phi)=>extrude(points,t).translate(0,0,-t/2).rotateX(phi*DEG);
    const circle=(r,n=48)=>seq(n,i=>[r*Math.cos(i*2*Math.PI/n),r*Math.sin(i*2*Math.PI/n)]);
    const curve=(r,a0,a1,n=9)=>seq(n,i=>{const a=(a0+(a1-a0)*i/(n-1))*DEG;return [r*Math.cos(a),r*Math.sin(a)]});

    // Holes through a wall about X. The hole axis starts at x on the axis, leans `tilt` from the radius towards +X, and
    // points along azimuth phi. Step k gives matching points on every surface that the hole meets.
    const N=48;
    function mouth(k,R,rho,tilt){
      const c=Math.cos(k*2*Math.PI/N),s=Math.sin(k*2*Math.PI/N),C=Math.cos(tilt*DEG),S=Math.sin(tilt*DEG);
      const y=Math.sqrt(R*R-rho*rho*s*s),along=(y+rho*c*S)/C;
      return {p:[along*S+rho*c*C,y,rho*s],n:[c*C,-c*S,s],along,c,s};
    }
    // One closed wall patch: x half width hx about the mouth, azimuth from phi-lo to phi+hi.
    function panel(ri,ro,rho,x,tilt,phi,hx,lo,hi){
      const pos=[],nor=[],ix=[],M=3,mid=ro*Math.tan(tilt*DEG);
      const put=(p,n)=>(pos.push(...p),nor.push(...n),pos.length/3-1);
      const quad=(a,b,c,d,flip)=>flip?ix.push(a,c,b,b,c,d):ix.push(a,b,c,b,d,c);
      const rim=k=>{const {c,s}=mouth(k,ro,rho,tilt),q=Math.max(Math.abs(c),Math.abs(s));return [mid+hx*c/q,(s>0?hi:lo)*DEG*s/q]};
      for(const R of [ro,ri]){
        const base=pos.length/3,out=R===ro?1:-1;
        for(let k=0;k<=N;k++){
          const [hx0,y,z]=mouth(k,R,rho,tilt).p,ha=Math.atan2(z,y),[bx,ba]=rim(k);
          for(let i=0;i<=M;i++){
            const t=i/M,a=ha+(ba-ha)*t,c=Math.cos(a),s=Math.sin(a);
            put([hx0+(bx-hx0)*t,R*c,R*s],[0,out*c,out*s]);
            if(k<N&&i<M){const q=base+k*(M+1)+i;quad(q,q+M+1,q+1,q+M+2,R===ri)}
          }
        }
      }
      for(let k=0;k<N;k++){
        const at=(R,j)=>{const m=mouth(j,R,rho,tilt);return put(m.p,m.n.map(v=>-v))};
        quad(at(ri,k),at(ri,k+1),at(ro,k),at(ro,k+1));
        const [x0,a0]=rim(k),[x1,a1]=rim(k+1),am=(a0+a1)/2;
        const n=Math.abs(x0-x1)<1e-6?[Math.sign(x0-mid),0,0]:[0,-Math.sin(am)*Math.sign(am),Math.cos(am)*Math.sign(am)];
        const edge=(R,xx,a)=>put([xx,R*Math.cos(a),R*Math.sin(a)],n);
        quad(edge(ri,x0,a0),edge(ro,x0,a0),edge(ri,x1,a1),edge(ro,x1,a1));
      }
      return geometry(pos,nor,ix).rotateX(phi*DEG).translate(x,0,0);
    }
    // A duct with a mitred foot on the wall surface R that ends square at distance `end` along its own axis.
    // R may be a function of x for an upright duct on a cone.
    function duct(R,ri,ro,x,tilt,phi,end){
      const pos=[],nor=[],ix=[],e=[Math.sin(tilt*DEG),Math.cos(tilt*DEG),0];
      const put=(k,rho,tip,n)=>{
        const r=typeof R==='function'?R(x+rho*Math.cos(k*2*Math.PI/N)):R,m=mouth(k,r,rho,tilt),d=tip?end-m.along:0;
        pos.push(...m.p.map((v,i)=>v+e[i]*d));nor.push(...(n||m.n.map(v=>v*(rho===ro?1:-1))));return pos.length/3-1};
      const quad=(a,b,c,d)=>ix.push(a,b,c,b,d,c),down=[0,-1,0];
      for(let k=0;k<N;k++){
        quad(put(k,ro,0),put(k,ro,1),put(k+1,ro,0),put(k+1,ro,1));
        quad(put(k,ri,1),put(k,ri,0),put(k+1,ri,1),put(k+1,ri,0));
        quad(put(k,ri,1,e),put(k+1,ri,1,e),put(k,ro,1,e),put(k+1,ro,1,e));
        quad(put(k,ro,0,down),put(k+1,ro,0,down),put(k,ri,0,down),put(k+1,ri,0,down));
      }
      return geometry(pos,nor,ix).rotateX(phi*DEG).translate(x,0,0);
    }

    // Pieces hang on a parent frame. `apart` opens the machine, `detach` lifts an inspected piece, both in that frame.
    function component(part,label,apart,o={}){
      const parent=new THREE.Group(),pc=new THREE.Group();
      if(o.frame)parent.quaternion.setFromRotationMatrix(o.frame);
      rootGroup.add(parent);parent.add(pc);
      Object.assign(pc.userData,{part,label,apart,detach:o.detach||V(0,0,9)});
      pieces.push(pc);return pc;
    }
    function tag(pc,m,sub,o){
      Object.assign(m.userData,{sub,ex:(o.ex||V(0,0,0)).clone()});
      if(o.front)m.userData.mode='front';
      if(o.ref)m.userData.ref=o.ref; // names the mesh that a drawing value is checked against
      pc.add(m);return m;
    }
    const solid=(pc,g,tone,sub,o={})=>tag(pc,paint(Array.isArray(g)?merge(g):g,tone,{part:pc.userData.part}),sub,o);
    // Everything round the axis comes in two halves. The half towards the camera (y < 0) is left out in Cutaway.
    const isFront=phi=>Math.cos(phi*DEG)<0;
    function halves(pc,tone,sub,make,o={}){
      for(const front of [false,true])solid(pc,make(front?90:-90,front),tone,sub,{...o,front});
    }
    const half=(outlines,start)=>outlines.map(p=>revolve(p,start,180));
    // Bolt heads: n places round the axis at x and radius r, as geometry or as instances.
    const around=(n,x,r,offset=180/n)=>seq(n,i=>{const a=offset+i*360/n;
      return {m:new THREE.Matrix4().makeRotationX(a*DEG).multiply(new THREE.Matrix4().makeTranslation(x,r,0)),front:isFront(a)}});
    const hex=(r,h)=>new THREE.CylinderGeometry(r,r,h,6).rotateZ(Math.PI/2);
    const heads=(list,r,h,front)=>list.filter(b=>front===undefined||b.front===front).map(b=>hex(r,h).applyMatrix4(b.m));
    // Upright solids from an [height, r] outline: along Z at (x, y), or along a radius at azimuth phi.
    const upright=(outline,x,y=0)=>revolve(outline,0,360,10).applyMatrix4(basis(Z,X,Y,V(x,y,0)));
    const radial=(g,x,phi)=>g.applyMatrix4(basis(Y,Z,X)).rotateX(phi*DEG).translate(x,0,0);
    // A round port with a bolted blank flange. It is drawn shut, so the wall under it stays whole.
    const port=(R,r,x,phi,h)=>[duct(R,r-.8,r,x,0,phi,h-1.6),
      ...[revolve(band(h-1.8,h-.1,r,r+2.8),0,360,10),revolve(band(h+.1,h+1.8,0,r+2.8),0,360,10),...heads(around(10,h+2.2,r+1.5),.7,.8)].map(g=>radial(g,x,phi))];

    // ---------- Coils ----------
    const G=.05; // paint gap between parts that rest on each other
    // Winding pack with shallow grooves between the turns on its outer face.
    function pack(x,[ri,r,w]){
      const n=Math.max(2,Math.round(w/2.6)),p=w/n,lo=x-w/2,out=[[lo,ri],[lo+w,ri],[lo+w,r]];
      for(let i=n-1;i>0;i--)out.push([lo+i*p+.2,r],[lo+i*p+.2,r-.5],[lo+i*p-.2,r-.5],[lo+i*p-.2,r]);
      return [...out,[lo,r]];
    }
    // A foot from a ring of radius r to a rail: curved seat, web, base plate and two hold-down bolts.
    function foot(x,r,w,back,railY,railZ,a0,a1){
      const s=back?1:-1,t=Math.max(2.4,w*.34),seat=curve(r+G,a0,a1),turn=q=>back?q:q.map(([y,z])=>[-y,z]);
      const lip=turn([...seat,...curve(r+2.2,a0,a1).reverse()]),plate=Math.max(w,9);
      return [slab(turn([...seat,[railY+5,railZ+2],[railY-6,railZ+2]]),x-t/2,x+t/2),
        slab(lip,x-w/2,x-t/2),slab(lip,x+t/2,x+w/2),box(plate,16,2-G,x,s*railY,railZ+1+G/2),
        ...[-1,1].map(k=>stud(1,1.2,x+k*(plate/2-1.6),s*(railY+6.4),railZ+2.6))];
    }
    const lift=470,wide=.45,L=D.rail; // explode: coils rise as one row and spread along the axis
    const place=x=>(x<0?'West':'East')+' · '+(Math.abs(x)/100).toFixed(2)+' m';
    for(const side of sides)for(const [x,r,w,ri] of D.cellCoils[side]){
      const pc=component('cellCoils',place(x),V(x*wide,0,lift)),lo=x-w/2,hi=x+w/2,solenoid=r>50;
      halves(pc,'copper','Coil pack',s=>half([pack(x,[ri,r,w])],s),{ref:'coil'});
      if(solenoid)halves(pc,'steel','Coil pack',(s,front)=>[78,40,2,-40].flatMap(a=>
        [band(lo-.7,lo,ri,r+.7),band(hi,hi+.7,ri,r+.7),band(lo,hi,r,r+.7)].map(p=>revolve(p,(front?180-a:a)-2.4,4.8))));
      const [a0,a1]=solenoid?[-84,-70]:[-78,-54];
      solid(pc,[true,false].flatMap(back=>foot(x,r,w,back,L.y,L.top,a0,a1)),'steel2','Mounting feet',{ex:V(0,0,-50)});
    }
    for(const side of sides)for(const [x,r,w,ri] of D.expanderCoils[side]){
      const pc=component('expanderCoils',place(x),V(x*wide,0,lift)),a=r>100?-61:r>70?-52:-55;
      halves(pc,'copper','Coil pack',s=>half([pack(x,[ri,r,w])],s),{ref:'coil'});
      halves(pc,'steel2','Mounting feet',(s,front)=>foot(x,r,w,!front,L.endY,L.endTop,a-7,a+7),{ex:V(0,0,-60)});
    }
    const M=D.mirror;
    for(const side of sides){
      const x=M[side],h=M.half,[oi,oo,ow]=M.outer,[ii,io,iw]=M.inner,k=sign[side];
      const pc=component('mirrorCoils',name[side],V(x*wide,0,lift));
      halves(pc,'copper','Outer winding',s=>half([pack(x,M.outer)],s),{ex:V(k*30,0,0),ref:'outer'});
      halves(pc,'bronze','Inner winding',s=>half([pack(x,M.inner)],s),{ref:'inner'});
      // End plates, a spacer sleeve between the windings and tie bars. The outer winding shows between the bars.
      halves(pc,'steel2','Support case',(s,front)=>[
        ...half([band(x-h,x-ow/2-.1,oi-.2,M.r),band(x+ow/2+.1,x+h,oi-.2,M.r),band(x-h,x+h,io+.1,oi-.2),
          band(x-ow/2,x-iw/2-.1,ii+.1,io+.1),band(x+iw/2+.1,x+ow/2,ii+.1,io+.1)],s),
        ...around(12,x,oo+1.4).filter(b=>b.front===front).map(b=>rod(.9,-ow/2-.1,ow/2+.1).applyMatrix4(b.m)),
        ...heads([...around(12,x-h-.4,oo+1.4),...around(12,x+h+.4,oo+1.4)],1.05,.8,front),
        ...foot(x,M.r,ow+2,!front,L.y,L.top,-76,-48)],{ex:V(k*62,0,0),ref:'case'});
    }

    // ---------- Central cell ----------
    const C=D.cell,B=D.beam,E=D.ecrh,R=C.r,Ri=C.r-C.wall;
    const cell=component('centralCell','Central cell',V(0,0,0));
    // Local X runs outward along a beam line, Y sideways, Z back towards the midplane and out. West lines carry
    // injectors and east lines dumps. The azimuth set is its own opposite, so each dump faces an injector.
    const level=a=>Math.round(Math.asin(Math.sin(a*DEG))/DEG);
    const lines=sides.flatMap(side=>B.azimuths.map(phi=>{
      const gap=k=>Math.min(...B.azimuths.filter(a=>a!==phi).map(a=>((a-phi)*k%360+360)%360))/2;
      const tilt=sign[side]*B.angle,e=V(Math.sin(tilt*DEG),Math.cos(tilt*DEG),0),front=isFront(phi);
      return {side,phi,tilt,front,frame:new THREE.Matrix4().makeRotationX(phi*DEG).multiply(basis(e,Z,e.clone().cross(Z))),
        lo:gap(-1),hi:gap(1),end:B.ends[side],label:(front?'Front':'Rear')+' · '+Math.abs(level(phi))+'° '+(level(phi)<0?'low':'high')};
    }));
    const hatch=20,hx=26,ew=15,ends=[[C.west,-1],[C.east,1]];
    halves(cell,'blue','Cylinder',(s,front)=>[
      ...half([band(C.west,E.x-ew,Ri,R),band(E.x+ew,-R-hx,Ri,R),band(-R+hx,R-hx,Ri,R),band(R+hx,C.east,Ri,R)],s),
      ...lines.filter(l=>l.front===front).map(l=>panel(Ri,R,B.bore,0,l.tilt,l.phi,hx,l.lo,l.hi)),
      // The band under the microwave window is drilled at the rear.
      ...(front?half([band(E.x-ew,E.x+ew,Ri,R)],s):[panel(Ri,R,E.window,E.x,0,0,ew,hatch,hatch),
        ...[-90,hatch].map(a=>revolve(band(E.x-ew,E.x+ew,Ri,R),a,90-hatch))])],{ref:'cylinder'});
    halves(cell,'steel','Cylinder',(s,front)=>[
      ...half([...ends.map(([x,k])=>band(x-k*2.6,x,R,R+5.4)),...[-198,-165,-16,16,165,198].map(x=>band(x-.9,x+.9,R,R+2.2))],s),
      ...heads(ends.flatMap(([x,k])=>around(36,x-k*3.1,R+3.2)),1,1,front),
      ...[-181,-121,0,121,181].flatMap(x=>port(R,6.5,x,front?180:0,57)),
      ...[-181,181].flatMap(x=>port(R,6.5,x,front?125:55,57)),
      ...(front?[]:[duct(R,E.window,E.window+1,E.x,0,0,54),radial(revolve(band(52,54,E.window+1,13)),E.x,0)])]);
    halves(cell,'steel2','Port ducts',(s,front)=>lines.filter(l=>l.front===front).flatMap(l=>[
      duct(R,B.bore,B.duct,0,l.tilt,l.phi,l.end),
      ...[revolve(band(l.end-2.4,l.end,B.duct,20.5)),revolve(band(l.end-17,l.end-15.6,B.duct,16.8)),...heads(around(D.bolts.beam,l.end-2.9,18.6),.95,1),
        ...seq(4,i=>fin([[l.end-15.6,B.duct-.1],[l.end-2.4,B.duct-.1],[l.end-2.4,19.5]],.9,45+90*i))].map(g=>g.applyMatrix4(l.frame))]),{ref:'ducts'});

    // Cone, gas valve band, throat and flare. Distances run outward from the midplane, so one outline serves both ends.
    function cone(side){
      const k=sign[side],x0=k*C[side],x1=k*C.coneEnd[side],xm=k*M[side],xn=k*D.neck[side][0],o=C.throat+C.throatWall,r1=D.neck.r1;
      const slope=(C.step-C.coneR)/(x1-x0),edge=xm-M.half,past=xm+M.half+1.4,skin=x=>x<x1?C.step-slope*(x-x0):C.coneR;
      return {k,x0,x1,skin,out:[[x0+.1,R+5.4],[x0+2.2,R+5.4],[x0+2.2,skin(x0+2.2)],[x1,C.coneR],[edge-2.5,C.coneR],[edge-.6,o],[past,o],[xn-1.6,12],[xn-1.6,r1+2.6],[xn,r1+2.6]],
        inn:[[xn,11.2],[past,C.throat],[edge-.6,C.throat],[edge-2.6,C.coneR-.8],[x1,C.coneR-.8],[x0+2.2,skin(x0+2.2)-1],[x0+.1,C.step-1]]};
    }
    for(const side of sides){
      const q=cone(side),{k,out,inn,skin}=q,flip=p=>p.map(([x,r])=>[k*x,r]),xv=k*D.gas[side],cut=1.7,tab=28,r1=C.coneR,r0=r1-.8,xp=q.x0+22;
      // The wall is split either side of the drilled band that lets the gas valve in from below.
      const before=flip([...out.slice(0,4),[xv-cut,r1],[xv-cut,r0],...inn.slice(4)]),after=flip([[xv+cut,r1],...out.slice(4),...inn.slice(0,4),[xv+cut,r0]]);
      const drilled=band(k*xv-cut,k*xv+cut,r0,r1);
      halves(cell,'blue','End cones',(s,front)=>[
        ...half([before,after,flip(band(q.x1-3,q.x1-1.4,skin(q.x1-1.4)-.4,13.2)),flip([[q.x0+31,skin(q.x0+31)-.4],[q.x0+32.6,skin(q.x0+32.6)-.4],[q.x0+32.6,skin(q.x0+31)+2],[q.x0+31,skin(q.x0+31)+2]])],s),
        revolve(drilled,front?90:-90+tab,180-tab),...(front?[]:[panel(r0,r1,1.3,k*xv,0,270,cut,tab,tab)]),
        ...port(x=>skin(k*x),6,k*xp,front?180:0,45),...heads(around(36,k*(q.x0+2.7),R+3.2),1,1,front),
        ...seq(12,i=>15+30*i).filter(a=>isFront(a)===front).map(a=>fin(flip([[q.x0+2.2,skin(q.x0+2.2)-.4],[q.x0+31,skin(q.x0+31)-.4],[q.x0+31,skin(q.x0+31)+2],[q.x0+2.2,R]]),1,a))],
        {ex:V(k*110,0,0),ref:'cone-'+side});
    }

    // ---------- Expander tanks ----------
    const T=D.tank;
    function dome(x0,x1,open0,open1){
      const c=T.corner,t=T.wall,bend=(x,q,a0,a1)=>curve(q,a0,a1,13).map(([u,v])=>[x+u,T.r-c+v]);
      return [[x0,open0],...bend(x0+c,c,180,90),...bend(x1-c,c,90,0),[x1,open1],[x1-t,open1],...bend(x1-c,c-t,0,90),...bend(x0+c,c-t,90,180),[x0+t,open0]];
    }
    for(const side of sides){
      const k=sign[side],[x0,x1]=T[side],[n0,n1,n2]=D.neck[side],{r1,r2}=D.neck,W=C.wall,far=side==='west'?x0:x1,xp=side==='west'?-525:463;
      const pc=component('expanders',name[side],V(k*130,0,0)),hoops=[x0+T.corner+2,x1-T.corner-2];
      halves(pc,'blue','Tank',s=>half([side==='west'?dome(x0,x1,0,r2-W):dome(x0,x1,r2-W,T.outlet)],s),{ref:'tank-'+side});
      halves(pc,'steel','Tank',(s,front)=>[
        ...half(hoops.flatMap(x=>[band(x-2.2,x-.1,T.r,T.r+6),band(x+.1,x+2.2,T.r,T.r+6)]),s),
        ...[36,72].flatMap(a=>port(T.r,8,xp,front?180-a:a,107)),
        // Small ports on the far end, and stays from the neck to the near one.
        ...[45,-45].flatMap(a=>[revolve(band(0,3,0,8)),revolve(band(3.1,5,0,8)),revolve(band(.1,2.4,8,8.8)),...heads(around(8,5.4,6.6),.7,.8)]
          .map(g=>(k<0?g.rotateZ(Math.PI):g).translate(far,48,0).rotateX((front?180-a:a)*DEG))),
        ...seq(12,i=>15+30*i).filter(a=>isFront(a)===front).map(a=>fin([[n2,r2],[n2-k*8,r2],[n2-k,46],[n2,46]],1.2,a)),
        ...(front?[]:hoops.map(x=>slab([[-5,T.r+5.6],[5,T.r+5.6],[3,T.r+14],[-3,T.r+14]],x-1,x+1,[[0,T.r+10.6,1.5]])))]);
      const list=hoops.flatMap(x=>[...around(40,x-2.7,T.r+3.4),...around(40,x+2.7,T.r+3.4)]),head=hex(1.2,1);
      for(const front of [false,true])tag(pc,paint.instanced(head,'bolt',list.filter(b=>b.front===front).map(b=>b.m),{part:'expanders'}),'Tank',{front});
      halves(pc,'blue','Neck',(s,front)=>[...half([[[n0+k*G,r1],[n1,r1],[n1,r2],[n2,r2],[n2,r2-W],[n1+k*W,r2-W],[n1+k*W,r1-W],[n0+k*G,r1-W]],
        band(n0+k*G,n0+k*1.6,r1,r1+2.6),band(n1+k*3,n1+k*4.6,r2,r2+4),band(n1+k*4.8,n1+k*6.4,r2,r2+4)],s),
        ...heads(around(D.bolts.neck,n0+k*2,r1+1.4),.6,.8,front),...heads(around(24,n1+k*6.8,r2+2.3),.8,.8,front),
        ...(k<0?port(r2,5.5,-412,front?180:0,42):[])],{ex:V(-k*70,0,0),ref:'neck-'+side});
    }

    // ---------- End plates, limiters ----------
    for(const side of sides){
      const k=sign[side],P=D.plates[side],pc=component('endPlates',name[side],V(k*(side==='west'?220:275),0,0));
      const face=P.x-k*.8,back=P.x+k*.8,frame=P.x+k*7,lo=Math.min(back,frame),span=Math.abs(frame-back),posts=[];
      solid(pc,P.rings.flatMap(([a,b],i)=>{
        const n=6+2*i,turn=360/n,gap=a?28/((a+b)/2):0,p=[[face,a],[face,b-.5],[face+k*.5,b],[back,b],[back,a]];
        return a?seq(n,j=>revolve(p,j*turn+gap,turn-2*gap)):[revolve(p)];
      }),'graphite','Ring sectors',{ref:'plate-'+side});
      for(const [a,b] of P.rings)for(let j=0;j<(a?8:1);j++)
        posts.push(...[rod(1.5,lo,lo+span),...[.3,.5,.7].map(t=>rod(2.2,lo+span*t-.4,lo+span*t+.4))].map(g=>g.translate(0,a?(a+b)/2:0,0).rotateX((22.5+j*45)*DEG)));
      // A spoked frame carries the insulators and reaches the tank wall.
      const last=P.rings.at(-1)[1],first=P.rings[0][0],x0=Math.min(frame,frame+k*3),inner=T.r-T.wall,hub=first?first+1.5:0,arms=(first||0)+5;
      const mount=[revolve(band(x0,x0+3,hub,arms+2)),revolve(band(x0,x0+3,last-6,last-2)),...seq(8,j=>[
        box(3,inner-.8-arms,3.6,x0+1.5,(inner-.8+arms)/2,0),slab([...curve(inner-.2,-4,4,7),...curve(inner-1.6,-4,4,7).reverse()],x0-1,x0+4)]
        .map(g=>g.rotateX((22.5+45*j)*DEG))).flat()];
      solid(pc,posts,'gold','Insulating mounts',{ex:V(k*24,0,0)});
      solid(pc,mount,'steel2','Insulating mounts',{ex:V(k*48,0,0)});
      const x=D.limiter[side],{skin}=cone(side),wall=d=>skin(k*x+d)-1.35,r=D.limiter.r,rim=component('limiters',name[side],V(k*45,0,0));
      solid(rim,revolve([[-2.2,wall(-2.2)],[-2.2,r+3],[-.9,r],[.9,r],[1.8,r+2.6],[1.8,wall(1.8)]].map(([d,q])=>[x+k*d,q])),'bronze','Limiter ring',{ref:'limiter-'+side});
    }

    // ---------- Neutral beams and dumps, drawn once along local X ----------
    const [t0,t1,ta,tb]=B.tank,[s0,s1,sr]=B.source,[d0,d1,dr]=B.dump,[p0,p1,pr]=B.neck;
    const flare=x=>ta+(tb-ta)*(x-t0)/(t1-6-t0),bellows=seq(8,i=>[[166-i*2.6,pr],[165.2-i*2.6,pr],[164.6-i*2.6,pr-1.7],[164-i*2.6,pr-1.7]]).flat();
    const plate=(y,z0,z1)=>[[-y,z0+3],[-y+3,z0],[y-3,z0],[y,z0+3],[y,z1],[-y,z1]];
    const injector={
      // Square gate valve with its actuator housing, then a bellows neck.
      duct:merge([slab(plate(24,-24,34),p0+.1,p0+5.6,[[0,0,B.bore+.5]]),box(5,18,14,p0+2.9,0,41.05),rod(2,p0-1,p0+7,0,45),
        ...[-1,1].flatMap(s=>[-18,-6,6,18,28].map(z=>rod(1,p0+5.6,p0+6.6,s*21.6,z,6))),
        revolve([[p0+5.7,15.2],[p1,15.2],[p1,22],[p1-2.6,22],[p1-2.6,pr-1.7],...bellows,[p0+8.4,pr-1.7],[p0+8.4,21],[p0+5.7,21]]),
        ...heads([...around(16,p0+8.9,19.4),...around(16,p1-3.1,20)],.95,1)]),
      shell:merge([revolve([[t0,16.5],[t0,ta],[t1-6,tb],[t1-3,tb-1.2],[t1-1,tb-4],[t1,tb-8],[t1,10],[t1-1.2,10],[t1-1.2,tb-8.4],[t1-2.2,tb-4.8],[t1-4,tb-2.4],[t1-6.4,tb-1.3],[t0+1.2,ta-1.2],[t0+1.2,16.5]])]),
      trim:merge([revolve([[p1+.1,15.2],[t0+1.2,15.2],[t0+1.2,16.4],[t0,16.4],[t0,22.5],[p1+.1,22.5]]),
        ...[190,232].map(x=>revolve([[x-1,flare(x-1)-.2],[x+1,flare(x+1)-.2],[x+1,flare(x)+1.6],[x-1,flare(x)+1.6]])),
        ...[211.2,213.7].map(x=>revolve([[x,flare(x)-.2],[x+2.3,flare(x+2.3)-.2],[x+2.3,flare(213)+3.8],[x,flare(213)+3.8]])),
        ...heads([...around(24,210.7,flare(213)+2.1),...around(24,216.5,flare(213)+2.1)],.95,1),
        revolve([[t1-1.2,8.6],[s0-.1,8.6],[s0-.1,15],[s0-2.4,15],[s0-2.4,10],[t1+1.4,10],[t1+1.4,13],[t1,13],[t1,9.9],[t1-1.2,9.9]]),
        ...seq(4,i=>[rod(1,t1-1,s0-.1,25),rod(1.9,s0-3.4,s0-2.2,25,0,6),rod(2.2,t1-1,t1+1.6,25)].map(g=>g.rotateX((45+90*i)*DEG))).flat(),
        ...[-1,1].map(s=>box(16,3,9,240,s*(flare(240)+1),0))]),
      // Magnetic screen, then the expansion chamber behind an insulator stack.
      body:merge([revolve([[s0,12.5],[s0+7,12.5],[s0+7,0],[314,0],[314,sr],...seq(6,i=>[[309-i*5,sr],[308-i*5,sr-.9],[306-i*5,sr-.9],[305-i*5,sr]]).flat(),[s0+3,sr],[s0+3,28],[s0,28]]),
        revolve([[322,0],[337,0],[337,20],[334.6,20],[334.6,17.5],[324.4,17.5],[324.4,23],[322,23]]),
        ...heads(around(16,s0+3.5,26.6),.8,1),...heads(around(12,337.4,18.6),.8,.9),box(16,7,10,300,sr+2.6,0),rod(1.4,308,330,sr+2.8)]),
      bronze:merge([revolve(band(s0+4.6,s0+6,0,12.4)),
        revolve([[314,0],[322,0],[322,20],...[321,318.7,316.4].flatMap(x=>[[x,20],[x,22.4],[x-1.4,22.4],[x-1.4,20]]),[314,20]]),
        revolve([[337,0],[s1,0],[s1,4],[344,7],[337,7]]),
        ...[0,180].flatMap(a=>[rod(2,337,343.5,12.5),rod(2.6,339,341,12.5,0,6)].map(g=>g.rotateX(a*DEG)))])
    };
    const catcher={
      box:merge([revolve([[135.1,B.bore],[d0+1.5,B.bore],[d0+1.5,dr-1.4],[d1-1.6,dr-1.4],[d1-1.6,0],[d1,0],[d1,dr],[d0,dr],[d0,20.5],[135.1,20.5]]),
        ...[148,157,166].map(x=>revolve(band(x-.8,x+.8,dr,dr+1.5))),...heads(around(16,d0+.4,19.6),.7,.8),
        ...[-1,1].map(s=>revolve(band(d1,d1+5,1.1,1.9),0,360,20).translate(0,s*8,0)),...heads(around(8,d1+.4,15),.9,.8)]),
      plate:merge([revolve([[B.plate,0],[B.plate+2,0],[B.plate+2,15.6],[B.plate+.6,15.6],[B.plate,15],...[12,9,6,3].flatMap(r=>[[B.plate,r+.25],[B.plate+.5,r],[B.plate,r-.25]])]),
        ...seq(4,i=>rod(1.2,B.plate+2,d1-1.6-G,10).rotateX((45+90*i)*DEG))])
    };
    const out=n=>V(n,0,0);
    for(const l of lines){
      const o={frame:l.frame,detach:out(9)},front=l.front;
      if(l.side==='west'){
        const pc=component('nbi',l.label,out(130),o);
        solid(pc,injector.body,'steel2','Ion source',{ex:out(190),ref:'source',front});
        solid(pc,injector.bronze,'bronze','Ion source',{ex:out(190),front});
        solid(pc,injector.shell,'blue','Neutraliser tank',{ex:out(100),ref:'neutraliser',front});
        solid(pc,injector.trim,'steel','Neutraliser tank',{ex:out(100),front});
        solid(pc,injector.duct,'steel2','Beam duct',{ex:out(30),ref:'neck',front});
      }else{
        const pc=component('dumps',l.label,out(130),o);
        solid(pc,catcher.box,'steel2','Dump box',{ex:out(70),ref:'dump',front});
        solid(pc,catcher.plate,'graphite','Dump plate',{ex:out(6),front});
      }
    }

    // ---------- Microwave launcher, at the rear between two solenoid coils ----------
    // The beam leaves the tube, meets the flat mirror, then the focusing mirror, and crosses the window along -Y.
    const ecrh=component('ecrh','Second-harmonic launcher',V(0,150,60));
    const rise=V(0,Math.cos(E.rise*DEG),Math.sin(E.rise*DEG)),flatAt=V(E.x,63,20),focusAt=V(E.x,69,0);
    const facing=(n,o)=>basis(n,X,n.clone().cross(X),o),down=focusAt.clone().sub(flatAt).normalize();
    const flat=facing(down.clone().add(rise).normalize(),flatAt),focus=facing(V(0,-1,0).sub(down).normalize(),focusAt),guide=facing(rise,flatAt);
    const g0=15,g1=g0+E.length,along=(list,m)=>list.map(g=>g.applyMatrix4(m)),postY=88,postZ=20+(postY-63)*Math.tan(E.rise*DEG);
    solid(ecrh,along([revolve(band(g0,g1,E.r-.6,E.r),0,360,8)],guide),'teal','Waveguide',{ex:V(0,34,59)});
    solid(ecrh,[...along([...[24,68,90,112].flatMap(x=>[revolve(band(x-2.2,x-.1,E.r,6.8),0,360,10),revolve(band(x+.1,x+2.2,E.r,6.8),0,360,10),box(3,2.4,2.4,x,0,7.4),box(3,2.4,2.4,x,0,-7.4)]),
        revolve(band(46,54,E.r,6.2),0,360,10)],guide),
      upright([[D.floor+2.5,0],[D.floor+2.5,5.4],[D.floor+30,5.4],[D.floor+30,3.6],[postZ-16,3.6],[postZ-16,2.2],[postZ-6.4,2.2],[postZ-6.4,0]],E.x,postY),
      box(24,24,2.5,E.x,postY,D.floor+1.25),box(7,9,4,E.x,postY,postZ-10)],'steel','Waveguide',{ex:V(0,34,59)});
    solid(ecrh,[...along([revolve(band(-1.4,0,0,8),0,360,8)],flat),
      ...along([revolve([[-1.8,0],[-.9,0],[-.7,4],[0,8.5],[-1.8,8.5]],0,360,8)],focus)],'copper','Mirrors',{ex:V(0,18,8)});
    const cheek=[[60,10],[62.5,-9.5],[67,-10],[79,4],[81,33],[79,41.5],[69.5,44],[60.5,31]];
    solid(ecrh,[...[-11.6,10.4].map(d=>slab(cheek,E.x+d,E.x+d+1.2,[[71,13,5.2],[70,29,4.6]])),
      ...along([box(1.6,20.8,9,-2.25)],flat),...along([box(1.6,20.8,9,-2.65)],focus),
      ...[flat,focus].flatMap(m=>along([-1,1].flatMap(s=>[rod(.6,-6,-3,s*6,3,8),rod(1.1,-6.6,-5.4,s*6,3,6),rod(.6,-6,-3,s*6,-3,8),rod(1.1,-6.6,-5.4,s*6,-3,6)]),m)),
      ...along([box(3.4,3.8,3,24,8.5,0),box(3.4,3.8,3,24,-8.5,0)],guide)],'steel2','Mirrors',{ex:V(0,18,8)});
    solid(ecrh,[revolve([[54.1,E.window],[54.1,13],[56.2,13],[56.2,7],[55.5,7],[55.5,E.window]]),...heads(around(D.bolts.window,56.6,11.4),.7,.8)].map(g=>radial(g,E.x,0)),'steel','Window flange',{ex:V(0,7,0),ref:'window'});
    solid(ecrh,radial(revolve(band(54.3,55.4,0,E.window-.05)),E.x,0),'glass','Window flange',{ex:V(0,7,0)});

    // ---------- Arc generator, gas boxes ----------
    const Q=D.gun,gun=component('gun','Arc generator',V(305,0,0)),[b0,b1,br]=Q.body,[f0,f1,fr]=Q.flange,tip=Q.tip[0];
    const washers=seq(20,i=>{const x=b0+4+i*3.6;return [[x,br-.9],[x,br],[x+2.6,br],[x+2.6,br-.9]]}).flat();
    solid(gun,[revolve([[b0,3],[b0,br],[b0+3,br],[b0+3,br-.9],...washers,[b1-10,br-.9],[b1-10,br],[b1+.6,br],[b1+.6,0],[b1-14,0],[b1-14,3]]),
      revolve([[tip,3.4],[tip,6.4],[tip+3,Q.tip[2]],[b0,Q.tip[2]],[b0,3],[tip+8,3]]),
      ...seq(4,i=>rod(.8,b0+1,b1+.6,br+.8).rotateX((45+90*i)*DEG))],'copper','Generator body',{ex:V(-60,0,0),ref:'gun'});
    solid(gun,[revolve([[f0,0],[f0,fr],[f1,fr],[f1,24],[f1-2,22],[f1-2,0]]),...heads(around(D.bolts.gun,f1+.6,31),1.3,1.2),
      ...seq(4,i=>rod(1.8,f1-2,f1+4,12).rotateX(i*90*DEG))],'steel','End flange',{ex:V(35,0,0),ref:'gunFlange'});
    for(const side of sides){
      const k=sign[side],x=D.gas[side],q=d=>x+k*d,pc=component('gas',name[side],V(k*70,0,0));
      // Channel collar with its drilled face towards the midplane.
      solid(pc,[revolve([[q(-2.3),5],[q(1.7),5],[q(1.7),8.7],[q(-2.3),8.7],[q(-2.3),8.1],[q(1.1),8.1],[q(1.1),5.6],[q(-2.3),5.6]]),
        slab(circle(8.7,60),Math.min(q(-2.3),q(-2.9)),Math.max(q(-2.3),q(-2.9)),[[0,0,5],...circle(6.85,16).map(p=>[...p,.42])])],'teal','Gas box');
      solid(pc,[[[-13,0],[-13,1.1],[-8.8,1.1],[-8.8,0]],[[-13,0],[-13,3.4],[-14.6,3.4],[-14.6,2.8],[-23,2.8],[-23,3.4],[-24.4,3.4],[-24.4,0]],
        [[-24.4,0],[-24.4,2.2],[-31,2.2],[-32,1.4],[-32,0]]].map(p=>upright(p,x)),'teal','Pulsed valve',{ex:V(0,0,-28),ref:'valve-'+side});
    }

    // ---------- Supports: a pair of rails under the cell, lower rails under the tanks, portal frames to the floor ----------
    const frames=component('supports','Support frames',V(0,0,-300)),steel=[],feet=[];
    const joist=(y,top,x0,x1,h=14)=>slab([[-5,-h],[5,-h],[5,-h+2],[1.4,-h+2],[1.4,-2],[5,-2],[5,0],[-5,0],[-5,-2],[-1.4,-2],[-1.4,-h+2],[-5,-h+2]].map(([a,b])=>[a+y,b+top]),x0,x1);
    function portal(x,top,reach,leg){
      const z=D.floor+2.5;
      steel.push(box(10,2*reach,12,x,0,top-6),box(7,2*leg-9,7,x,0,z+30));
      for(const s of [-1,1]){
        const brace=[[s*(leg-4.5),top-12],[s*(leg-26),top-12],[s*(leg-4.5),top-34]];
        steel.push(box(9,9,top-12-z,x,s*leg,(top-12+z)/2),slab(brace,x-1.5,x+1.5));
        feet.push(box(20,20,2.5,x,s*leg,z-1.25),...[-1,1].flatMap(i=>[-1,1].map(j=>stud(1.1,1.6,x+i*7.6,s*leg+j*7.6,z+.8))));
      }
    }
    for(const x of [-332,-238,0,238,330])portal(x,L.top-14,60,50);
    for(const x of [-592,-513,-402,402,494,552])portal(x,L.endTop-14,70,58);
    for(const s of [-1,1]){
      steel.push(joist(s*L.y,L.top,-364,361),joist(s*L.endY,L.endTop,-606,-384),joist(s*L.endY,L.endTop,383,566));
      for(const x of [-184,-236,0,184,236])steel.push(...foot(x,R,7,s>0,L.y,L.top,-84,-66));
    }
    for(const x of [-534,-490,462,500]){
      const seat=curve(T.r+G,-125,-55,25),lip=[...seat,...curve(T.r+2.4,-125,-55,25).reverse()];
      steel.push(slab([...seat,[66,L.endTop+3],[-66,L.endTop+3]],x-2,x+2),slab(lip,x-6,x-2),slab(lip,x+2,x+6),box(12,134,3,x,0,L.endTop+1.5));
    }
    solid(frames,steel,'steel2','Frames');solid(frames,feet,'graphite','Frames');

    // ---------- Plasma: a closed skin just outside the glow ----------
    const plasma=component('plasma','Confined plasma',V(0,0,0)),skin=GLOW.tube.map(([x,r])=>[x,r*1.01+.08]);
    skin[0][0]-=.05;skin.at(-1)[0]+=.05;
    solid(plasma,revolve([[skin[0][0],0],...skin,[skin.at(-1)[0],0]],0,360,5),'plasma','Deuterium plasma');

    // Drop degenerate triangles at closed paths, once per shared buffer.
    const cleaned=new Set(),a0=V(0,0,0),a1=V(0,0,0),a2=V(0,0,0);
    rootGroup.traverse(m=>{
      if(!m.isMesh||cleaned.has(m.geometry))return;
      const g=m.geometry,p=g.attributes.position,ix=g.index.array,keep=[];
      cleaned.add(g);
      for(let j=0;j<ix.length;j+=3){
        a0.fromBufferAttribute(p,ix[j]);a1.fromBufferAttribute(p,ix[j+1]).sub(a0);a2.fromBufferAttribute(p,ix[j+2]).sub(a0);
        const area=a1.lengthSq()*a2.lengthSq();
        if(area-a1.dot(a2)**2>area*1e-9)keep.push(ix[j],ix[j+1],ix[j+2]);
      }
      if(keep.length!==ix.length)g.setIndex(keep);
      g.computeBoundingBox();g.computeBoundingSphere();
    });
    return {root:rootGroup,pieces};
  }
  root.MachineGeometry={build,D,SCALE,ART,GLOW};
})(globalThis);
