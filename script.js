import * as THREE from 'three';

const mount=document.querySelector('#chip-canvas');
if(mount){
 const scene=new THREE.Scene();
 const camera=new THREE.PerspectiveCamera(33,1,.1,100);
 camera.position.set(5.4,4.5,7.5);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setClearColor(0,0);
 renderer.outputColorSpace=THREE.SRGBColorSpace;mount.appendChild(renderer.domElement);
 scene.add(new THREE.AmbientLight(0x9fcaff,1.45));
 const key=new THREE.PointLight(0x61e8e6,110,30);key.position.set(4,5,5);scene.add(key);
 const rim=new THREE.PointLight(0x638dff,90,25);rim.position.set(-5,3,-4);scene.add(rim);
 const group=new THREE.Group();scene.add(group);
 const mat=(color,metalness=.5,roughness=.3,emissive=0)=>new THREE.MeshStandardMaterial({color,metalness,roughness,emissive,emissiveIntensity:.7});
 const base=new THREE.Mesh(new THREE.BoxGeometry(3.6,.42,3.6),mat(0x102a40,.85,.25));group.add(base);
 const baseEdge=new THREE.Mesh(new THREE.BoxGeometry(3.72,.08,3.72),mat(0x4ecbd0,.7,.25,0x103b45));baseEdge.position.y=-.18;group.add(baseEdge);
 const substrate=new THREE.Mesh(new THREE.BoxGeometry(2.75,.18,2.75),mat(0x071521,.7,.3));substrate.position.y=.29;group.add(substrate);
 const frame=new THREE.Mesh(new THREE.BoxGeometry(2.5,.07,2.5),mat(0x54dce0,.7,.25,0x123d49));frame.position.y=.42;group.add(frame);
 const core=new THREE.Mesh(new THREE.BoxGeometry(1.72,.3,1.72),mat(0x17485b,.7,.2,0x0b6570));core.position.y=.61;group.add(core);
 const coreTop=new THREE.Mesh(new THREE.BoxGeometry(1.42,.045,1.42),mat(0x286d7c,.6,.2,0x1a5964));coreTop.position.y=.78;group.add(coreTop);
 // Central die micro-grid
 const trace=mat(0x78f3ee,.4,.2,0x2c8d91);
 for(let i=0;i<7;i++)for(let j=0;j<7;j++){
  const pad=new THREE.Mesh(new THREE.BoxGeometry(.11,.012,.11),trace);
  pad.position.set(-.48+i*.16,.81,-.48+j*.16);group.add(pad);
 }
 // Package pin banks and luminous traces on all edges.
 const pinMat=mat(0x5ce1e6,.8,.2,0x164d5a),pinGeo=new THREE.BoxGeometry(.13,.09,.22);
 for(let i=0;i<12;i++){
  const p=-1.5+i*.273;
  for(const s of [-1,1]){
   let a=new THREE.Mesh(pinGeo,pinMat);a.position.set(p,-.02,s*1.82);group.add(a);
   let b=new THREE.Mesh(pinGeo,pinMat);b.rotation.y=Math.PI/2;b.position.set(s*1.82,-.02,p);group.add(b);
  }
 }
 const lineMat=new THREE.MeshStandardMaterial({color:0x54cbd5,emissive:0x164a5a,emissiveIntensity:.8});
 for(let i=0;i<8;i++){
  const p=-1.3+i*.37;
  for(const s of [-1,1]){
   const l=new THREE.Mesh(new THREE.BoxGeometry(.018,.015,.48),lineMat);l.position.set(p,.47,s*1.05);group.add(l);
   const m=new THREE.Mesh(new THREE.BoxGeometry(.48,.015,.018),lineMat);m.position.set(s*1.05,.47,p);group.add(m);
  }
 }
 const halo=new THREE.Mesh(new THREE.TorusGeometry(2.65,.008,6,150),new THREE.MeshBasicMaterial({color:0x54cbd8,transparent:true,opacity:.45}));
 halo.rotation.x=Math.PI/2.4;halo.position.y=-.26;group.add(halo);
 const halo2=new THREE.Mesh(new THREE.TorusGeometry(2.9,.005,5,150),new THREE.MeshBasicMaterial({color:0x658dff,transparent:true,opacity:.28}));
 halo2.rotation.x=Math.PI/2.1;halo2.rotation.y=.3;halo2.position.y=-.36;group.add(halo2);
 // Small orbiting data points
 const dots=new THREE.Group();group.add(dots);
 for(let i=0;i<18;i++){
  const d=new THREE.Mesh(new THREE.SphereGeometry(.025,8,8),new THREE.MeshBasicMaterial({color:i%2?0x61e8e6:0x719dff}));
  const a=i/18*Math.PI*2;d.position.set(Math.cos(a)*2.35,.05+Math.sin(a*3)*.13,Math.sin(a)*2.35);dots.add(d);
 }
 group.rotation.set(-.22,.35,0);
 const pointer={x:0,y:0,down:false,lastX:0,lastY:0,rotY:0,rotX:0};
 mount.addEventListener('pointerdown',e=>{pointer.down=true;pointer.lastX=e.clientX;pointer.lastY=e.clientY;mount.setPointerCapture(e.pointerId)});
 mount.addEventListener('pointerup',()=>pointer.down=false);
 mount.addEventListener('pointermove',e=>{
  if(pointer.down){pointer.rotY+=(e.clientX-pointer.lastX)*.009;pointer.rotX+=(e.clientY-pointer.lastY)*.006;pointer.lastX=e.clientX;pointer.lastY=e.clientY}
  else{const r=mount.getBoundingClientRect();pointer.x=((e.clientX-r.left)/r.width-.5)*2;pointer.y=((e.clientY-r.top)/r.height-.5)*2}
 });
 mount.addEventListener('pointerleave',()=>{pointer.x=0;pointer.y=0;pointer.down=false});
 function resize(){const w=mount.clientWidth,h=mount.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
 const ro=new ResizeObserver(resize);ro.observe(mount);resize();
 const clock=new THREE.Clock();
 function tick(){
  requestAnimationFrame(tick);const t=clock.getElapsedTime();
  if(!pointer.down){group.rotation.y+=(.35+Math.sin(t*.24)*.13+pointer.x*.2+pointer.rotY-group.rotation.y)*.018;group.rotation.x+=(-.22+pointer.rotX-pointer.y*.11-group.rotation.x)*.018}
  group.position.y=Math.sin(t*.8)*.08;halo.rotation.z=t*.11;halo2.rotation.z=-t*.075;dots.rotation.y=-t*.18;
  renderer.render(scene,camera);
 }
 tick();
}

const toggle=document.querySelector('.nav-toggle'),nav=document.querySelector('.navigation');
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');if(toggle)toggle.textContent='☰'}));
document.querySelector('#year').textContent=new Date().getFullYear();

// Subtle reveal-on-scroll entrance; content remains visible when motion is reduced.
if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
 const reveal=[...document.querySelectorAll('.capability,.project,.timeline article,.recognition-list>div')];
 reveal.forEach(el=>el.classList.add('will-reveal'));
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12});
 reveal.forEach(el=>observer.observe(el));
}
