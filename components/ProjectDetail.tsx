"use client";

import Link from "next/link";
import {FrameEditorial} from "@/components/frame/FrameEditorial";
import {ProjectVisual} from "@/components/ProjectVisual";
import {CaseResearch} from "@/components/CaseResearch";
import {ProjectLab} from "@/components/ProjectLab";
import {ReadingProgress,Reveal,useLanguage} from "@/components/SiteUtilities";
import {type Project,translation} from "@/data/projects";

export function ProjectDetail({project,next}:{project:Project;next:Project}){
 const [language,setLanguage]=useLanguage();
 const t=translation[language];
 const es=language==="es";
 if(project.slug==="frame-private-archive")return <FrameEditorial/>;
 const sections=[{id:"challenge",text:es?"El reto":"Challenge"},{id:"process",text:es?"Método":"Method"},{id:"interactive-lab",text:es?"Laboratorio":"Interactive lab"},{id:"reflection",text:es?"Conclusiones":"Reflection"}];
 return <main className="case-page" id="top"><ReadingProgress/>
    <header className="case-header wrap"><Link href="/" className="brand" aria-label="Home"><span className="monogram">NS<span>/</span></span><span className="brand-caption">NICOLÁS<br/>SCHROEDER</span></Link><div className="case-header-right"><button type="button" className="language-switch" onClick={()=>setLanguage(language==="en"?"es":"en")} aria-label={es?"Cambiar a inglés":"Switch to Spanish"}>{language.toUpperCase()} ↗</button><Link href="/projects">← {t.back}</Link></div></header>
    <section className="case-hero wrap"><p className="eyebrow"><span className="eyebrow-square"/>{project.number} / {project.eyebrow[language]} / {project.year}</p><h1>{project.name}</h1><p className="case-lead">{project.tagline[language]}</p><div className="case-hero-art"><ProjectVisual project={project}/></div></section>
    <section className="case-stats wrap"><div className="stat-lead">{t.evidence}</div>{project.signals.map(x=><div className="case-stat" key={x.value}><strong>{x.value}</strong><span>{x.label[language]}</span></div>)}</section>
    <div className="case-jumpnav wrap" aria-label={es?"Navegación de caso":"Case navigation"}><span>INDEX / {project.number}</span><div>{sections.map((x,i)=><a key={x.id} href={`#${x.id}`}><small>0{i+1}</small>{x.text}</a>)}</div></div>
    <section className="case-story wrap" id="challenge"><Reveal className="case-story-heading"><p className="eyebrow">{es?"ACERCA DEL PROYECTO":"ABOUT THE CASE"}</p><h2>{project.description[language]}</h2><div className="case-status"><span className="status-dot"/>{t.status}: {project.status[language]}</div></Reveal><div className="case-story-content" id="process">
      <Reveal><article><span className="case-index">01</span><h3>{t.problem}</h3><p>{project.problem[language]}</p></article></Reveal>
      <Reveal><article><span className="case-index">02</span><h3>{t.method}</h3><p>{project.approach[language]}</p></article></Reveal>
      <Reveal><article><span className="case-index">03</span><h3>{t.result}</h3><p>{project.outcome[language]}</p></article></Reveal>
    </div></section>
    <CaseResearch slug={project.slug} language={language}/>
    <ProjectLab project={project} language={language}/>
    <section className="case-reflection wrap" id="reflection"><div><p className="eyebrow">{es?"LA PARTE QUE IMPORTA":"THE PART THAT MATTERS"}</p><h2>{es?"Pensar también significa reconocer límites.":"Good analysis knows its limits."}</h2><p>{project.limitation[language]}</p></div><blockquote>{es?"Cada resultado tiene un contexto. Esta es la parte que todavía exige verificación.":"Every result has a context. This is the part that still needs verification."}</blockquote></section>
    <section className="case-tech wrap"><div><p className="eyebrow">{es?"APORTACIÓN Y ALCANCE":"ROLE / CONTRIBUTION"}</p><h3>{t.role}</h3><p>{project.role[language]}</p></div><div><p className="eyebrow">CAPABILITIES</p><h3>{t.tools}</h3><div className="case-skilltags">{project.technologies.map(x=><span key={x}>{x}</span>)}</div></div></section>
    {project.slug==="flight-delay-intelligence"&&<div className="sx-credits wrap"><span>RESEARCH TEAM</span><p>{es?"Desarrollado con José Miguel Guevara y Diego García. La ejecución conjunta en Databricks no implica que todas las contribuciones sean de una sola cuenta.":"Developed with José Miguel Guevara and Diego García. Shared Databricks execution does not imply single-person authorship."}</p></div>}
    {project.slug==="predicting-irrigation-need"&&<div className="sx-credits wrap"><span>RESEARCH TEAM</span><p>{es?"Proyecto académico con José Miguel Guevara y Sofía Villegas.":"Academic project with José Miguel Guevara and Sofía Villegas."}</p></div>}
    {project.external && <div className="case-source wrap"><a href={project.external.url} target="_blank" rel="noopener noreferrer">{t.source}: {project.external.label} ↗</a></div>}
    <section className="case-next"><div className="wrap"><span className="eyebrow light">{t.further}</span><Link href={`/projects/${next.slug}`}><span>{next.name}</span><span>↗</span></Link></div></section>
    <footer className="mini-footer wrap"><Link href="/">NS/ — PORTFOLIO</Link><a href="#top">{es?"Volver arriba":"Back to top"} ↑</a><span>2026 · CDMX</span></footer>
  </main>;
}
