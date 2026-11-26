"use client";
import {useEffect,useState} from "react";
import type {Language} from "@/data/projects";
export function useLanguage(){
 const [language,setLanguage]=useState<Language>("en");
 useEffect(()=>{try{const saved=window.localStorage.getItem("sn-language");if(saved==="en"||saved==="es")setLanguage(saved);}catch{}},[]);
 function change(next:Language){setLanguage(next);try{window.localStorage.setItem("sn-language",next);document.documentElement.lang=next;}catch{}}
 useEffect(()=>{document.documentElement.lang=language;},[language]);
 return [language,change] as const;
}
export function ReadingProgress(){const [progress,setProgress]=useState(0);useEffect(()=>{const update=()=>{const total=document.documentElement.scrollHeight-innerHeight;setProgress(total>0?Math.min(100,window.scrollY/total*100):0)};update();window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);return()=>{window.removeEventListener("scroll",update);window.removeEventListener("resize",update)}},[]);return <div className="reading-progress" style={{width:`${progress}%`}} aria-hidden="true"/>}
export function Reveal({children,className=""}:{children:React.ReactNode;className?:string}){const [visible,setVisible]=useState(false);const [element,setElement]=useState<HTMLElement|null>(null);useEffect(()=>{if(!element)return;const match=window.matchMedia("(prefers-reduced-motion: reduce)");if(match.matches||!("IntersectionObserver" in window)){setVisible(true);return;}const obs=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){setVisible(true);obs.unobserve(entry.target)}},{threshold:.12,rootMargin:"0px 0px -25px 0px"});obs.observe(element);return()=>obs.disconnect()},[element]);return <div ref={setElement} className={`reveal ${visible?"is-visible":""} ${className}`}>{children}</div>}
