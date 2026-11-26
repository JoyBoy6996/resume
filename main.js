import * as THREE from "three";

const host = document.querySelector("#webgl");
let renderer, scene, camera, orb, frameId;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function initScene(){
  if(!host || !window.WebGLRenderingContext) return;
  try{
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(38, host.clientWidth/host.clientHeight, .1, 100);
    camera.position.z = 7.4;
    renderer = new THREE.WebGLRenderer({alpha:true, antialias:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0x9c9aff, 1.25));
    const key = new THREE.PointLight(0xaaa0ff, 34, 20); key.position.set(3,3,4); scene.add(key);
    const cyan = new THREE.PointLight(0x5de0d4, 24, 18); cyan.position.set(-3,-2,2); scene.add(cyan);

    const geometry = new THREE.IcosahedronGeometry(1.48, 5);
    const material = new THREE.MeshPhysicalMaterial({
      color:0x8c86d9, metalness:.72, roughness:.22, transmission:.12,
      thickness:.8, clearcoat:1, clearcoatRoughness:.12,
      emissive:0x171333, emissiveIntensity:.28
    });
    orb = new THREE.Mesh(geometry, material);
    scene.add(orb);

    const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.57, 2),
      new THREE.MeshBasicMaterial({color:0xaaa4ff, wireframe:true, transparent:true, opacity:.16}));
    orb.add(wire);

    const ringMat = new THREE.MeshBasicMaterial({color:0x70d8d0, transparent:true, opacity:.48});
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.03,.006,8,180),ringMat);
    ring.rotation.set(1.05,.2,-.35); scene.add(ring);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.18,.004,8,180),
      new THREE.MeshBasicMaterial({color:0xa99dff,transparent:true,opacity:.28}));
    ring2.rotation.set(.45,1.0,.6); scene.add(ring2);

    const points = new THREE.BufferGeometry();
    const positions = [];
    for(let i=0;i<420;i++){
      const r=2.5+Math.random()*1.9, a=Math.random()*Math.PI*2, y=(Math.random()-.5)*4.5;
      positions.push(Math.cos(a)*r,y,Math.sin(a)*r);
    }
    points.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
    scene.add(new THREE.Points(points,new THREE.PointsMaterial({color:0xb6b2ff,size:.018,transparent:true,opacity:.65})));

    const pointer={x:0,y:0,tx:0,ty:0};
    host.addEventListener("pointermove",e=>{
      const rect=host.getBoundingClientRect();
      pointer.tx=((e.clientX-rect.left)/rect.width-.5)*.65;
      pointer.ty=((e.clientY-rect.top)/rect.height-.5)*.55;
    },{passive:true});
    host.addEventListener("pointerleave",()=>{pointer.tx=0;pointer.ty=0;});
    const clock=new THREE.Clock();
    function animate(){
      frameId=requestAnimationFrame(animate);
      const t=clock.getElapsedTime();
      pointer.x+=(pointer.tx-pointer.x)*.035; pointer.y+=(pointer.ty-pointer.y)*.035;
      if(!reducedMotion){
        orb.rotation.y=t*.13+pointer.x; orb.rotation.x=Math.sin(t*.22)*.12+pointer.y;
        ring.rotation.z=-t*.07; ring2.rotation.x=.45+Math.sin(t*.18)*.12;
        orb.position.y=Math.sin(t*.55)*.07;
      } else { orb.rotation.y=.5; }
      renderer.render(scene,camera);
    }
    animate();
    const resize=()=>{
      const w=host.clientWidth,h=host.clientHeight;
      camera.aspect=w/h; camera.updateProjectionMatrix(); renderer.setSize(w,h);
    };
    new ResizeObserver(resize).observe(host);
  }catch(e){ console.warn("3D scene unavailable; continuing with CSS layout.",e); }
}
initScene();

const progress=document.querySelector("#progress");
window.addEventListener("scroll",()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=(max>0?window.scrollY/max*100:0)+"%";
},{passive:true});

const toggle=document.querySelector("#menuToggle"), links=document.querySelector("#navLinks");
toggle?.addEventListener("click",()=>links.classList.toggle("open"));
links?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>links.classList.remove("open")));

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}});
},{threshold:.12});
document.querySelectorAll(".section-kicker,.about-grid,.section-heading,.skill-card,.project-card,.timeline-item,.contact-inner>h2,.contact-inner>p,.contact-email").forEach((el,i)=>{
  el.classList.add("reveal"); if(el.classList.contains("skill-card"))el.style.transitionDelay=(i%4)*70+"ms"; observer.observe(el);
});
document.querySelector("#year").textContent=new Date().getFullYear();