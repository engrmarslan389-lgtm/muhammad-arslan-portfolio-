import * as THREE from 'three';

const mount = document.querySelector('#chip-scene');
if (mount) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(5.6, 4.4, 7.8);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  mount.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0x9acbff, 1.5));
  const key = new THREE.PointLight(0x5ce1e6, 95, 30);
  key.position.set(4, 5, 5); scene.add(key);
  const rim = new THREE.PointLight(0x548cff, 75, 25);
  rim.position.set(-5, 2, -4); scene.add(rim);

  const chip = new THREE.Group();
  scene.add(chip);
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x10283b, metalness: .78, roughness: .28 });
  const edgeMat = new THREE.MeshStandardMaterial({ color: 0x5ce1e6, metalness: .65, roughness: .24, emissive: 0x123e48, emissiveIntensity: .8 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x081521, metalness: .65, roughness: .35 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(3.5, .42, 3.5), bodyMat);
  chip.add(base);
  const top = new THREE.Mesh(new THREE.BoxGeometry(2.55, .22, 2.55), darkMat);
  top.position.y = .31; chip.add(top);
  const inset = new THREE.Mesh(new THREE.BoxGeometry(2.28, .045, 2.28), edgeMat);
  inset.position.y = .445; chip.add(inset);
  const core = new THREE.Mesh(new THREE.BoxGeometry(1.65, .25, 1.65), new THREE.MeshStandardMaterial({color:0x123d52,metalness:.7,roughness:.2,emissive:0x0b6972,emissiveIntensity:.65}));
  core.position.y = .59; chip.add(core);
  const coreTop = new THREE.Mesh(new THREE.BoxGeometry(1.35, .035, 1.35), new THREE.MeshStandardMaterial({color:0x1c6574,metalness:.55,roughness:.22,emissive:0x155b66,emissiveIntensity:.55}));
  coreTop.position.y = .735; chip.add(coreTop);

  // Fine traces on the package surface.
  const traceMat = new THREE.MeshStandardMaterial({color:0x4cbed0,emissive:0x174b5c,emissiveIntensity:.7,metalness:.6,roughness:.3});
  for (let i=0;i<8;i++) {
    const offset = -1.35 + i*.385;
    for (const sign of [-1,1]) {
      const line1 = new THREE.Mesh(new THREE.BoxGeometry(.018,.018,.42),traceMat);
      line1.position.set(offset,.47,sign*1.02); chip.add(line1);
      const line2 = new THREE.Mesh(new THREE.BoxGeometry(.42,.018,.018),traceMat);
      line2.position.set(sign*1.02,.47,offset); chip.add(line2);
    }
  }
  // Metallic pins around all four edges.
  const pinGeo = new THREE.BoxGeometry(.12,.1,.24);
  for(let i=0;i<11;i++){
    const p=-1.45+i*.29;
    for(const side of [-1,1]){
      const a=new THREE.Mesh(pinGeo,edgeMat);a.position.set(p,-.02,side*1.82);chip.add(a);
      const b=new THREE.Mesh(pinGeo,edgeMat);b.rotation.y=Math.PI/2;b.position.set(side*1.82,-.02,p);chip.add(b);
    }
  }
  // A subtle floating data halo.
  const halo = new THREE.Mesh(new THREE.TorusGeometry(2.55,.008,6,120),new THREE.MeshBasicMaterial({color:0x3e9db8,transparent:true,opacity:.48}));
  halo.rotation.x=Math.PI/2.5;halo.position.y=-.25;chip.add(halo);
  chip.rotation.set(-.18,.35,0);

  const pointer={x:0,y:0};
  mount.addEventListener('pointermove',e=>{
    const r=mount.getBoundingClientRect();
    pointer.x=((e.clientX-r.left)/r.width-.5)*2;
    pointer.y=((e.clientY-r.top)/r.height-.5)*2;
  });
  mount.addEventListener('pointerleave',()=>{pointer.x=0;pointer.y=0;});
  function resize(){
    const w=mount.clientWidth,h=mount.clientHeight;
    renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
  }
  const observer=new ResizeObserver(resize);observer.observe(mount);resize();
  const clock=new THREE.Clock();
  function animate(){
    requestAnimationFrame(animate);
    const t=clock.getElapsedTime();
    chip.rotation.y += (pointer.x*.22 + Math.sin(t*.28)*.08 - chip.rotation.y)*.018;
    chip.rotation.x += (-.18 - pointer.y*.12 + Math.sin(t*.38)*.025 - chip.rotation.x)*.018;
    chip.position.y=Math.sin(t*.8)*.09;
    halo.rotation.z=t*.12;
    renderer.render(scene,camera);
  }
  animate();
}

const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
toggle?.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded',String(open));
  toggle.textContent=open?'×':'☰';
});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');if(toggle)toggle.textContent='☰';
}));
document.querySelector('#year').textContent=new Date().getFullYear();
