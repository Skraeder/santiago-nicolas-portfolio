"use client";

import {useEffect,useState} from "react";
import Link from "next/link";
import {ProjectVisual} from "@/components/ProjectVisual";
import {type Language,type Project,translation} from "@/data/projects";

export function ProjectDetail({project,next}:{project:Project;next:Project}){
  const [language,setLanguage]=useState<Language>("en");
  useEffect(()=>{try{const saved=localStorage.getItem("sn-language");if(saved==="es"||saved==="en")setLanguage(saved);}catch{}},[]);
  const toggle=()=>{const nextLang=language==="en"?"es":"en";setLanguage(nextLang);try{localStorage.setItem("sn-language",nextLang)}catch{}};
  const t=translation[language];
  return <main className="case-page">
    <header className="case-header wrap"><Link href="/" className="brand"><span className="monogram">S<span>/</span>N</span><span className="brand-caption">SANTIAGO NICOLÁS<br/>ROLDÁN SCHROEDER</span></Link><div className="case-header-right"><button type="button" className="language-switch" onClick={toggle}>{language.toUpperCase()} ↗</button><Link href="/#work">← {t.back}</Link></div></header>
    <section className="case-hero wrap"><p className="eyebrow"><span className="eyebrow-square"/>{project.number} / {project.eyebrow[language]} / {project.year}</p><h1>{project.name}</h1><p className="case-lead">{project.tagline[language]}</p><div className="case-hero-art"><ProjectVisual project={project}/></div></section>
    <section className="case-stats wrap"><div className="stat-lead">{t.evidence}</div>{project.signals.map(x=><div className="case-stat" key={x.value}><strong>{x.value}</strong><span>{x.label[language]}</span></div>)}</section>
    <section className="case-story wrap"><div className="case-story-heading"><p className="eyebrow">ABOUT THE CASE</p><h2>{project.description[language]}</h2><div className="case-status"><span className="status-dot"/>{t.status}: {project.status[language]}</div></div><div className="case-story-content">
      <article><span className="case-index">01</span><h3>{t.problem}</h3><p>{project.problem[language]}</p></article>
      <article><span className="case-index">02</span><h3>{t.method}</h3><p>{project.approach[language]}</p></article>
      <article><span className="case-index">03</span><h3>{t.result}</h3><p>{project.outcome[language]}</p></article>
      <article className="caveat"><span className="case-index">04</span><h3>{t.caveat}</h3><p>{project.limitation[language]}</p></article>
    </div></section>
    <section className="case-tech wrap"><div><p className="eyebrow">ROLE / CONTRIBUTION</p><h3>{t.role}</h3><p>{project.role[language]}</p></div><div><p className="eyebrow">CAPABILITIES</p><h3>{t.tools}</h3><div className="case-skilltags">{project.technologies.map(x=><span key={x}>{x}</span>)}</div></div></section>
    {project.external && <div className="case-source wrap"><a href={project.external.url} target="_blank" rel="noopener noreferrer">{t.source}: {project.external.label} ↗</a></div>}
    <section className="case-next"><div className="wrap"><span className="eyebrow light">{t.further}</span><Link href={`/projects/${next.slug}`}><span>{next.name}</span><span>↗</span></Link></div></section>
    <footer className="mini-footer wrap"><Link href="/">S/N — PORTFOLIO</Link><span>2026 · CDMX</span></footer>
  </main>;
}
