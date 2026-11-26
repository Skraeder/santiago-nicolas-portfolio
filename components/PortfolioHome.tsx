"use client";

import {useEffect,useMemo,useState} from "react";
import Link from "next/link";
import {ProjectVisual} from "@/components/ProjectVisual";
import {type Category,type Language,projects,experiences,translation} from "@/data/projects";

function useLanguage(){
 const [language,setLanguage]=useState<Language>("en");
 useEffect(()=>{try{const saved=window.localStorage.getItem("sn-language");if(saved==="es"||saved==="en")setLanguage(saved);}catch{}},[]);
 const change=(s:Language)=>{setLanguage(s);try{window.localStorage.setItem("sn-language",s);}catch{}};
 return [language,change] as const;
}

function Mark(){return <span className="monogram" aria-label="Santiago Nicolás">S<span>/</span>N</span>}

export function PortfolioHome(){
 const [language,setLanguage]=useLanguage();
 const [filter,setFilter]=useState<Category|"all">("all");
 const t=translation[language];
 const filtered=useMemo(()=>projects.filter(p=>filter==="all"||p.category===filter),[filter]);
 const tabs:[Category|"all",string][]=[["all",t.all],["data",t.data],["product",t.product],["finance",t.finance]];
 return <>
   <header className="site-header">
     <Link className="brand" href="/" aria-label="Home"><Mark/><span className="brand-caption">SANTIAGO NICOLÁS<br/>ROLDÁN SCHROEDER</span></Link>
     <nav aria-label="Main navigation"><a href="#work">{t.work}</a><a href="#experience">{t.experience}</a><a href="#about">{t.about}</a></nav>
     <div className="header-actions"><button type="button" className="language-switch" aria-label="Change language" onClick={()=>setLanguage(language==="en"?"es":"en")}>{language.toUpperCase()} <span>↗</span></button><a className="header-contact" href="mailto:nicorolsch@gmail.com">{t.contact} <span>↗</span></a></div>
   </header>

   <main>
    <section className="hero" id="top">
      <div className="hero-grain"/>
      <div className="hero-content wrap">
        <p className="eyebrow light"><span className="eyebrow-square"/>{t.tag}</p>
        <div className="hero-title-wrap"><h1><span>{t.heroA}</span><br/><em>{t.heroB}</em></h1></div>
        <div className="hero-subline"><p>{t.heroDescription}</p><a href="#work" className="round-arrow" aria-label={t.explore}>↘</a></div>
        <div className="hero-foot"><span>SELECTED RESEARCH / 2025—2026</span><span>CDMX · MX</span><span>SCROLL TO EXPLORE ↓</span></div>
      </div>
      <svg className="hero-lines" viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {[0,1,2,3,4,5,6].map(i=><circle key={i} cx="750" cy="370" r={90+i*67} stroke="#f1ece3" strokeOpacity=".09" strokeWidth="1" fill="none"/>)}
        <path d="M200 710 C340 660 500 480 670 520 S860 350 1100 180" stroke="#e1ad8c" strokeWidth="2" fill="none" strokeDasharray="8 12" className="hero-airroute"/>
        <circle cx="670" cy="520" r="7" fill="#d5a082"/><circle cx="890" cy="318" r="6" fill="none" stroke="#d5a082" strokeWidth="2"/>
        <g fontFamily="monospace" fontSize="13" fill="#d7d1ca" opacity=".8"><text x="625" y="563">34° 40' 20"</text><text x="848" y="286">RESEARCH / 01</text></g>
      </svg>
    </section>

    <section className="work-section wrap" id="work">
      <div className="section-overline"><span>01 / {t.work.toUpperCase()}</span><span>2025—2026</span></div>
      <div className="section-heading"><h2>{t.indexTitle}</h2><p>{t.indexDesc}</p></div>
      <div className="filterbar" role="group" aria-label="Filter projects">
        {tabs.map(([key,label])=><button key={key} type="button" className={filter===key?"filter active":"filter"} aria-pressed={filter===key} onClick={()=>setFilter(key)}>{label}<span>{key==="all"?projects.length:projects.filter(p=>p.category===key).length}</span></button>)}
      </div>
      <div className="project-grid">
        {filtered.map((p,i)=><Link href={`/projects/${p.slug}`} key={p.slug} className={`project-card ${filter==="all" && i===0?"project-hero-card":""}`}>
          <div className="project-card-art"><ProjectVisual project={p}/><span className="art-view-icon">↗</span></div>
          <div className="project-card-meta"><span>{p.number} / {p.eyebrow[language]}</span><span>{p.year}</span></div>
          <div className="project-card-title"><h3>{p.name}</h3><span aria-hidden="true">↗</span></div>
          <p className="project-card-desc">{p.tagline[language]}</p>
          {p.featured && <div className="tagline-strip"><span>{p.signals[0]?.value}</span><span>{p.signals[0]?.label[language]}</span></div>}
        </Link>)}
      </div>
    </section>

    <section className="experiences-section" id="experience">
      <div className="wrap">
        <div className="section-overline on-dark"><span>02 / {t.experience.toUpperCase()}</span><span>PROFESSIONAL CONTEXT</span></div>
        <div className="experience-heading"><h2>{t.proTitle}</h2><p>{t.proDesc}</p></div>
        <div className="experience-list">
          {experiences.map((x,i)=><article className="experience-row" key={x.company}>
            <span className="experience-no">0{i+1}</span><div><h3>{x.company}</h3><p className="experience-job">{x.title[language]}</p></div><p className="experience-desc">{x.summary[language]}</p><span className="experience-period">{x.period}</span>
          </article>)}
        </div>
        <p className="confidential-note">* {t.note}</p>
      </div>
    </section>

    <section className="about-section wrap" id="about">
      <div className="section-overline"><span>03 / {t.about.toUpperCase()}</span><span>PERSONAL NOTE</span></div>
      <div className="about-columns"><h2>{t.aboutTitle}</h2><div><p>{t.aboutBody}</p><div className="about-quote">“{t.aboutEnd}”</div><div className="skill-list"><span>Python & SQL</span><span>Data Analytics</span><span>Financial Reasoning</span><span>Product Thinking</span></div></div></div>
    </section>

    <footer className="site-footer" id="contact"><div className="wrap"><p className="eyebrow light">04 / CONTACT</p><h2>{t.contactTitle}<br/><em>{t.contactBody}</em></h2><div className="footer-links"><a href="mailto:nicorolsch@gmail.com">{t.email} ↗</a><a href="https://www.linkedin.com/in/santiago-nicolas-roldan-schroeder" target="_blank" rel="noopener noreferrer">{t.linkedin} ↗</a></div><div className="footer-bottom"><Mark/><span>{t.bottom}</span><a href="#top">BACK TO TOP ↑</a></div></div></footer>
   </main>
 </>;
}
