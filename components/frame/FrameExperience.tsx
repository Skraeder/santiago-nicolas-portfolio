"use client";
import {useCallback,useEffect,useRef,useState} from 'react';
import type {Language} from '@/data/projects';
type Point=[number,number];
type Vec=[number,number,number];
const finishColors={walnut:{front:'#654a38',side:'#3b3029',edge:'#bd9573'},oak:{front:'#b49a77',side:'#7f6a4f',edge:'#e9d0aa'},ink:{front:'#303637',side:'#181e1d',edge:'#6b7570'}} as const;
type Finish=keyof typeof finishColors;
function polygon(ctx:CanvasRenderingContext2D,pts:Point[],fill:string,stroke?:string){ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.4;ctx.stroke()}}
function perspective(v:Vec,angY:number,angX:number,zoom:number):Point{
 const y=angY*Math.PI/180,x=angX*Math.PI/180;
 const xx=v[0]*Math.cos(y)+v[2]*Math.sin(y);let zz=-v[0]*Math.sin(y)+v[2]*Math.cos(y);
 const yy=v[1]*Math.cos(x)-zz*Math.sin(x);zz=v[1]*Math.sin(x)+zz*Math.cos(x);
 const f=830/(830+zz);return [380+xx*zoom*f,290+yy*zoom*f];
}
function FrameCanvas({finish,chapter,exploded,photo,resetKey}:{finish:Finish;chapter:number;exploded:boolean;photo:HTMLImageElement|null;resetKey:number}){
 const ref=useRef<HTMLCanvasElement>(null),drag=useRef<{x:number;y:number}|null>(null);const [angY,setY]=useState(-19),[angX,setX]=useState(-8),[zoom,setZoom]=useState(.87);
 useEffect(()=>{setY(-19);setX(-8);setZoom(.87)},[resetKey]);
 useEffect(()=>{const c=ref.current;if(!c)return;const ctx=c.getContext('2d');if(!ctx)return;const ratio=Math.min(2,window.devicePixelRatio||1);const width=c.clientWidth||760,height=c.clientHeight||580;c.width=Math.round(width*ratio);c.height=Math.round(height*ratio);ctx.setTransform(c.width/760,0,0,c.height/580,0,0);ctx.clearRect(0,0,760,580);
  // Original parametric geometry based on proposed 360x460x24 mm frame, scaled to illustration units.
  const color=finishColors[finish];
  const project=(x:number,y:number,z:number)=>perspective([x,y,z],angY,angX,zoom);
  const rect=(l:number,t:number,r:number,b:number,z:number)=>[project(l,t,z),project(r,t,z),project(r,b,z),project(l,b,z)];
  const ex=exploded?68:0;
  ctx.fillStyle='#d9d0c2';ctx.fillRect(0,0,760,580);
  ctx.fillStyle='#d0c3b0';ctx.fillRect(0,430,760,150);
  for(let i=0;i<7;i++){ctx.strokeStyle='rgba(45,43,39,.07)';ctx.beginPath();ctx.moveTo(0,450+i*28);ctx.lineTo(760,448+i*28);ctx.stroke();}
  ctx.fillStyle='rgba(32,26,21,.12)';ctx.beginPath();ctx.ellipse(390,488,160,27,0,0,Math.PI*2);ctx.fill();
  const outerZ=40+ex;
  polygon(ctx,[project(-170,-218,-28),project(170,-218,-28),project(170,218,-28),project(-170,218,-28)],color.side);
  polygon(ctx,[project(170,-218,-28),project(170,-218,outerZ),project(170,218,outerZ),project(170,218,-28)],color.side);
  polygon(ctx,[project(-170,218,-28),project(170,218,-28),project(170,218,outerZ),project(-170,218,outerZ)],color.edge);
  polygon(ctx,rect(-170,-218,170,218,outerZ),color.front,color.edge);
  const q=rect(-141,-187,141,187,outerZ+1);polygon(ctx,q,'#ece1d3');
  // Cartridge image is rendered on its own projected plane, in a clip area of the front.
  const artZ=outerZ+2+(exploded?47:0),frameClip=rect(-128,-173,128,173,artZ);
  ctx.save();ctx.beginPath();frameClip.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.clip();
  if(photo){const a=frameClip[0],b=frameClip[1],d=frameClip[3];ctx.save();ctx.transform((b[0]-a[0])/256,(b[1]-a[1])/256,(d[0]-a[0])/346,(d[1]-a[1])/346,a[0],a[1]);ctx.drawImage(photo,0,0,256,346);ctx.restore();}
  else {const bg=['#9e8169','#36524d','#ad8f82'][chapter],sun=['#e5c6a5','#d5d8aa','#eadac4'][chapter];ctx.fillStyle=bg;ctx.fillRect(50,45,650,510);ctx.fillStyle=sun;ctx.beginPath();ctx.arc(430,193,88,0,Math.PI*2);ctx.fill();ctx.fillStyle=chapter===1?'#25423c':'#725947';ctx.beginPath();ctx.moveTo(60,407);ctx.bezierCurveTo(180,300,230,360,330,292);ctx.bezierCurveTo(450,225,560,420,700,260);ctx.lineTo(700,590);ctx.lineTo(60,590);ctx.fill();}
  ctx.restore();polygon(ctx,frameClip,'rgba(250,243,230,.06)','rgba(247,236,214,.8)');
  if(exploded){for(const [z,label] of [[-60,'BACK'],[25,'CARTRIDGE'],[artZ,'ARTWORK'],[outerZ+84,'COVER'] ] as [number,string][]) {const p=project(170,0,z);ctx.font='12px monospace';ctx.fillStyle='#55463f';ctx.fillText(label,p[0]+18,p[1]);ctx.strokeStyle='#a5795d';ctx.beginPath();ctx.moveTo(p[0]+5,p[1]-3);ctx.lineTo(p[0]+13,p[1]-3);ctx.stroke();}}
  ctx.fillStyle='#655449';ctx.font='12px monospace';ctx.fillText('FRAME / MODEL VIEW / 360 × 460 × 24 mm (CONCEPT)',26,550);
 },[finish,chapter,exploded,photo,angY,angX,zoom]);
 return <div className="sx-frame-canvas"><div className="sx-canvas-caption"><span>OBJECT VIEW / PARAMETRIC</span><span>DRAG TO ROTATE · SCROLL TO ZOOM</span></div><canvas ref={ref} aria-label="Interactive projected 3D frame object" onPointerDown={e=>{drag.current={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{if(!drag.current)return;setY(y=>Math.max(-75,Math.min(75,y+(e.clientX-drag.current!.x)*.42)));setX(x=>Math.max(-35,Math.min(35,x-(e.clientY-drag.current!.y)*.24)));drag.current={x:e.clientX,y:e.clientY}}} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null} onWheel={e=>{setZoom(z=>Math.max(.62,Math.min(1.3,z+(e.deltaY>0?-.04:.04))))}}/><div className="sx-frame-keycontrols"><button type="button" onClick={()=>setY(y=>Math.max(-75,y-12))} aria-label="Rotate left">↶</button><button type="button" onClick={()=>setY(y=>Math.min(75,y+12))} aria-label="Rotate right">↷</button><button type="button" onClick={()=>setZoom(z=>Math.min(1.3,z+.08))} aria-label="Zoom in">+</button><button type="button" onClick={()=>setZoom(z=>Math.max(.62,z-.08))} aria-label="Zoom out">−</button></div></div>;
}
const exhibition=[{id:'01',name:'A quiet place',src:'ABSTRACT LANDSCAPE',tone:'warm'},{id:'02',name:'Fragments',src:'ARCHIVE NOTES',tone:'sage'},{id:'03',name:'After the light',src:'COLLECTED MOMENTS',tone:'stone'}];
function SpatialGallery({language,chapter}:{language:Language;chapter:number}){
 const es=language==='es';const [active,setActive]=useState(chapter),[look,setLook]=useState(0),[fullscreenError,setFullscreenError]=useState(false);const ref=useRef<HTMLDivElement>(null);
 return <div className="sx-gallery"><div className="sx-gallery-head"><span>SPATIAL ARCHIVE / BROWSER GALLERY</span><span>03 CHAPTERS</span></div>
 <div ref={ref} className="sx-gallery-room" tabIndex={0} onKeyDown={e=>{if(e.key==='ArrowLeft'){e.preventDefault();setActive(a=>(a+2)%3)}if(e.key==='ArrowRight'){e.preventDefault();setActive(a=>(a+1)%3)}}}>
  <div className="sx-gallery-scene" style={{transform:`translateX(${look*7}px) rotateY(${look*1.8}deg)`}}>
  <div className="sx-wall-back"/><div className="sx-wall-side left"/><div className="sx-wall-side right"/><div className="sx-floor"/>
  <div className="sx-gallery-artrow">{exhibition.map((work,i)=><button className={`sx-gallery-piece ${work.tone} ${active===i?'active':''}`} key={i} type="button" onClick={()=>setActive(i)} aria-pressed={active===i}><div className="sx-picture-art"><div className="sx-art-sun"/><div className="sx-art-hill"/></div><span>{work.id}</span></button>)}</div>
  </div>
 </div><div className="sx-gallery-toolbar"><button type="button" onClick={()=>{setActive(a=>(a+2)%3);setLook(x=>Math.max(-5,x-1))}}>← {es?'Anterior':'Previous'}</button><div><strong>{exhibition[active].name}</strong><span>{exhibition[active].src} · {active+1}/3</span></div><button type="button" onClick={()=>{setActive(a=>(a+1)%3);setLook(x=>Math.min(5,x+1))}}>{es?'Siguiente':'Next'} →</button><button type="button" onClick={()=>{if(ref.current?.requestFullscreen)ref.current.requestFullscreen().catch(()=>setFullscreenError(true));else setFullscreenError(true)}}>{es?'Pantalla completa':'Fullscreen'} ⛶</button></div>
 {fullscreenError&&<p className="sx-error" role="alert">{es?'Tu navegador no permite pantalla completa en este contexto.':'Fullscreen is unavailable in this browser context.'}</p>}<p className="sx-fineprint">{es?'Galería 3D navegable en navegador. No representa una sesión de realidad virtual con visor ni un archivo privado implementado.':'Browser-navigable spatial gallery, not a headset VR session or deployed private archive.'}</p></div>;
}
export function FrameExperience({language}:{language:Language}){
 const es=language==='es';const [finish,setFinish]=useState<Finish>('walnut'),[chapter,setChapter]=useState(0),[exploded,setExploded]=useState(false),[photo,setPhoto]=useState<HTMLImageElement|null>(null),[resetKey,setResetKey]=useState(0),[mode,setMode]=useState<'object'|'gallery'>('object');
 const [fileName,setFileName]=useState(''),[photoError,setPhotoError]=useState('');const objectUrl=useRef<string|null>(null);
 const handleFile=useCallback((file?:File)=>{if(!file)return;setPhotoError('');if(!file.type.startsWith('image/')||file.size>10000000){setPhotoError('Please select an image under 10 MB.');return;}if(objectUrl.current)URL.revokeObjectURL(objectUrl.current);const url=URL.createObjectURL(file);objectUrl.current=url;const img=new Image();img.onload=()=>setPhoto(img);img.onerror=()=>{URL.revokeObjectURL(url);objectUrl.current=null;setPhoto(null);setPhotoError('Unable to read this image.');};img.src=url;setFileName(file.name);},[]);
 useEffect(()=>()=>{if(objectUrl.current)URL.revokeObjectURL(objectUrl.current)},[]);
 return <section className="sx-lab sx-frame" id="interactive-lab"><div className="sx-labtop"><div><span className="sx-micro">FRAME / OBJECT ↔ ARCHIVE</span><h2>{es?'La memoria también tiene estructura.':'An archive you can hold.'}</h2><p>{es?'Explora el objeto modular, cambia sus capítulos y entra a una galería espacial en navegador.':'Explore the modular object, change its story cartridges and enter a spatial browser gallery.'}</p></div><span className="sx-numbermark">03 / 06</span></div>
 <div className="sx-tabs" role="tablist"><button role="tab" aria-selected={mode==='object'} className={mode==='object'?'selected':''} onClick={()=>setMode('object')}>{es?'Objeto 3D':'3D Object'}</button><button role="tab" aria-selected={mode==='gallery'} className={mode==='gallery'?'selected':''} onClick={()=>setMode('gallery')}>{es?'Galería espacial':'Spatial Gallery'}</button></div>
 {mode==='gallery'?<SpatialGallery language={language} chapter={chapter}/>:<div className="sx-frame-grid"><FrameCanvas finish={finish} chapter={chapter} exploded={exploded} photo={photo} resetKey={resetKey}/><div className="sx-frame-settings"><div className="sx-panelheading"><span>01 / CONFIGURATION</span><h3>{es?'Tu archivo, una pieza a la vez.':'A different chapter, same object.'}</h3></div><div className="sx-config-group"><span>{es?'Acabado':'Finish'}</span><div className="sx-finishes">{(['walnut','oak','ink'] as Finish[]).map(k=><button key={k} type="button" aria-pressed={finish===k} onClick={()=>setFinish(k)}><i style={{background:finishColors[k].front}}/>{k}</button>)}</div></div><div className="sx-config-group"><span>{es?'Cartucho visible':'Visible cartridge'}</span><div className="sx-chapters">{exhibition.map((x,i)=><button type="button" key={x.id} aria-pressed={chapter===i} onClick={()=>{setChapter(i);setPhoto(null);setFileName('')}}><span>{x.id}</span><strong>{x.name}</strong></button>)}</div></div><div className="sx-config-group"><label className="sx-filelabel">{es?'Agregar foto desde tu dispositivo':'Use a photo from your device'} <input type="file" accept="image/*" onChange={e=>handleFile(e.target.files?.[0])}/></label>{photoError&&<p className="sx-error" role="alert">{photoError}</p>}{fileName&&<p className="sx-fineprint">{fileName} · {es?'Se queda en este navegador':'Stays in this browser'}</p>}{photo&&<button type="button" className="sx-textbutton" onClick={()=>{setPhoto(null);setFileName('')}}>{es?'Quitar foto':'Remove photo'}</button>}</div><div className="sx-config-rows"><label><input type="checkbox" checked={exploded} onChange={e=>setExploded(e.target.checked)}/>{es?'Mostrar capas separadas':'Exploded layers'}</label><button type="button" onClick={()=>{setResetKey(n=>n+1);setExploded(false);setFinish('walnut');setChapter(0);setPhoto(null);setFileName('')}}>{es?'Restablecer':'Reset'} ↺</button></div><p className="sx-disclaimer">{es?'Geometría paramétrica interactiva basada en el concepto técnico. No sustituye CAD de fabricación ni valida el mecanismo físico.':'Interactive parametric geometry based on the technical concept. Not production CAD or a physical mechanism validation.'}</p></div></div>}
 <div className="sx-formula"><span>PRODUCT NOTES</span><p>{es?'La memoria técnica especifica un cuerpo 360 × 460 × 24 mm, tres cartuchos (uno activo), guías mecánicas y un cierre lateral. Su construcción física, resistencia, AR y VR con visor siguen pendientes de validación.':'The technical memo specifies a 360 × 460 × 24 mm body, three cartridges (one active), mechanical guides and a lateral closure. Physical fabrication, structural testing, AR and headset VR are not verified.'}</p></div>
 </section>;
}
