'use client';
import {useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
import type {Language} from '@/data/projects';

const works=['/frame/italia-1.webp','/frame/italia-2.webp','/frame/italia-3.webp'];
export function SpatialGallery({language}:{language:Language}){
 const es=language==='es';const mount=useRef<HTMLDivElement>(null);const sceneRef=useRef<{renderer:THREE.WebGLRenderer,camera:THREE.PerspectiveCamera,dispose:()=>void}|null>(null);
 const [vrSupported,setVRSupported]=useState(false);const [error,setError]=useState('');const [room,setRoom]=useState(0);
 useEffect(()=>{const target=mount.current;if(!target)return;let destroyed=false;
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x141516);scene.fog=new THREE.Fog(0x141516,10,24);
 const camera=new THREE.PerspectiveCamera(68,target.clientWidth/Math.max(target.clientHeight,1),.06,40);camera.position.set(0,1.65,4.2);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'default'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(target.clientWidth,target.clientHeight);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.3;renderer.xr.enabled=true;target.appendChild(renderer.domElement);
 const base=new THREE.MeshStandardMaterial({color:0x242527,roughness:.9});const light=new THREE.MeshStandardMaterial({color:0xd1d0cc,roughness:.9});
 function box(w:number,h:number,d:number,x:number,y:number,z:number,mat:THREE.Material){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);scene.add(m);return m}
 box(11,.12,13,0,-.06,-1,base);box(11,.12,13,0,5.2,-1,base);box(.12,5.3,13,-5.5,2.55,-1,base);box(.12,5.3,13,5.5,2.55,-1,base);box(11,5.3,.15,0,2.55,-7.5,light);
 const grid=new THREE.GridHelper(11,22,0x333537,0x292b2d);grid.position.y=.01;scene.add(grid);
 const ambient=new THREE.AmbientLight(0xffffff,1.25);scene.add(ambient);
 const lamps=[-3.3,0,3.3];for(const x of lamps){const l=new THREE.SpotLight(0xffffff,44,14,Math.PI/6,.75,1.7);l.position.set(x,4,-2.7);l.target.position.set(x,2,-7.2);scene.add(l,l.target);}
 const loader=new THREE.TextureLoader();for(let i=0;i<works.length;i++){
 const x=lamps[i];box(2.55,3.3,.11,x,2.36,-7.28,new THREE.MeshStandardMaterial({color:0x36251e,roughness:.55}));box(2.26,3.03,.12,x,2.36,-7.19,new THREE.MeshStandardMaterial({color:0xf1f0ed,roughness:.85}));
 const tex=loader.load(works[i]);tex.colorSpace=THREE.SRGBColorSpace;const artwork=new THREE.Mesh(new THREE.PlaneGeometry(1.86,2.62),new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide}));artwork.position.set(x,2.36,-7.115);scene.add(artwork);
 }
 const marker=new THREE.Mesh(new THREE.BoxGeometry(1.2,.03,.12),new THREE.MeshBasicMaterial({color:0xff571a}));marker.position.set(0,.012,-4);scene.add(marker);
 let pitch=0,yaw=0,drag=false,px=0,py=0;const keys=new Set<string>();
 function down(e:PointerEvent){drag=true;px=e.clientX;py=e.clientY;renderer.domElement.setPointerCapture(e.pointerId)}
 function move(e:PointerEvent){if(!drag)return;yaw-=(e.clientX-px)*.0033;pitch=Math.max(-.75,Math.min(.75,pitch-(e.clientY-py)*.003));px=e.clientX;py=e.clientY}
 function up(){drag=false}
 function keydown(e:KeyboardEvent){if(['KeyW','KeyA','KeyS','KeyD','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code)){keys.add(e.code);if(document.activeElement===renderer.domElement)e.preventDefault()}}
 function keyup(e:KeyboardEvent){keys.delete(e.code)}
 renderer.domElement.tabIndex=0;renderer.domElement.setAttribute('aria-label','3D gallery. Drag to look around; use W A S D to move.');renderer.domElement.addEventListener('pointerdown',down);renderer.domElement.addEventListener('pointermove',move);renderer.domElement.addEventListener('pointerup',up);renderer.domElement.addEventListener('pointercancel',up);renderer.domElement.addEventListener('keydown',keydown);renderer.domElement.addEventListener('keyup',keyup);
 const timer=new THREE.Clock();function draw(){let dt=Math.min(.04,timer.getDelta());if(!renderer.xr.isPresenting){if(keys.has('ArrowLeft'))yaw+=dt*1.1;if(keys.has('ArrowRight'))yaw-=dt*1.1;if(keys.has('ArrowUp'))pitch+=dt*.8;if(keys.has('ArrowDown'))pitch-=dt*.8;camera.rotation.order='YXZ';camera.rotation.set(pitch,yaw,0);const forward=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw));const side=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));if(keys.has('KeyW'))camera.position.addScaledVector(forward,dt*2);if(keys.has('KeyS'))camera.position.addScaledVector(forward,-dt*2);if(keys.has('KeyA'))camera.position.addScaledVector(side,-dt*2);if(keys.has('KeyD'))camera.position.addScaledVector(side,dt*2);camera.position.x=THREE.MathUtils.clamp(camera.position.x,-4.3,4.3);camera.position.z=THREE.MathUtils.clamp(camera.position.z,-6.3,4.6)}renderer.render(scene,camera)}
 renderer.setAnimationLoop(draw);const obs=new ResizeObserver(()=>{if(!target||destroyed)return;camera.aspect=target.clientWidth/Math.max(target.clientHeight,1);camera.updateProjectionMatrix();renderer.setSize(target.clientWidth,target.clientHeight)});obs.observe(target);
 if(navigator.xr)void navigator.xr.isSessionSupported('immersive-vr').then(ok=>{if(!destroyed)setVRSupported(ok)}).catch(()=>{});
 sceneRef.current={renderer,camera,dispose:()=>{destroyed=true;obs.disconnect();renderer.setAnimationLoop(null);renderer.domElement.removeEventListener('pointerdown',down);renderer.domElement.removeEventListener('pointermove',move);renderer.domElement.removeEventListener('pointerup',up);renderer.domElement.removeEventListener('pointercancel',up);renderer.domElement.removeEventListener('keydown',keydown);renderer.domElement.removeEventListener('keyup',keyup);for(const o of scene.children){if(o instanceof THREE.Mesh){o.geometry.dispose();const mats=Array.isArray(o.material)?o.material:[o.material];mats.forEach(m=>{if(m instanceof THREE.MeshBasicMaterial && m.map)m.map.dispose();m.dispose()})}}renderer.dispose();renderer.domElement.remove();}};
 return ()=>{sceneRef.current?.dispose();sceneRef.current=null};
 },[]);
 function focus(i:number){const c=sceneRef.current?.camera;if(!c)return;setRoom(i);c.position.set((i-1)*3.3,1.65,-1.15);c.rotation.set(0,0,0)}
 async function enterVR(){const {renderer}=sceneRef.current??{};if(!renderer||!navigator.xr)return;try{const session=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor','bounded-floor']});await renderer.xr.setSession(session)}catch{setError(es?'El dispositivo no permitió iniciar el visor VR.':'This device could not start a VR session.')}}
 return <section className="ns-spatial" id="spatial"><header><span>04 / SPATIAL ARCHIVE</span><h2>{es?'UNA GALERÍA.':'A SPACE FOR'}<br/><em>{es?'TRES HISTORIAS.':'THREE STORIES.'}</em></h2><p>{es?'Explora tres fotografías en un espacio tridimensional. Arrastra para mirar y usa W/A/S/D para caminar.':'Explore three photographs in a navigable 3D room. Drag to look around; W/A/S/D to walk.'}</p></header><div className="ns-gallery-wrap"><div className="ns-gallery-canvas" ref={mount}/><aside><span>ARCHIVE / 01—03</span><h3>{es?'Explorar la colección':'Explore the collection'}</h3>{works.map((_,i)=><button key={i} onClick={()=>focus(i)} aria-pressed={room===i}><span>0{i+1}</span> {['CHAPTER ONE','CHAPTER TWO','CHAPTER THREE'][i]} <b>↗</b></button>)}<button type="button" className="ns-gallery-vr" disabled={!vrSupported} onClick={enterVR}>{vrSupported?'ENTER VR ↗':es?'VR NO DISPONIBLE':'VR UNAVAILABLE'}</button><p>{es?'La sala funciona en computadora y celular. VR solo se habilita en visores compatibles con WebXR. No equivale a AR.':'This room runs on desktop and mobile. VR activates only on WebXR-compatible headsets; it is not AR.'}</p>{error&&<p role="alert">{error}</p>}</aside></div></section>
}
