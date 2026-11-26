import type { Project } from "@/data/projects";

export function ProjectVisual({ project, compact = false }: {project: Project; compact?: boolean}) {
  return (
    <div className={`project-art art-${project.visual} ${compact ? "art-compact" : ""}`} aria-hidden="true">
      <div className="art-coordinate top">{project.number} / RESEARCH ARCHIVE</div>
      {project.visual === "flight" && (
        <svg viewBox="0 0 700 390" className="art-svg" preserveAspectRatio="xMidYMid meet">
          <defs><radialGradient id="radarGlow"><stop offset="0" stopColor="#b58d70" stopOpacity=".25"/><stop offset="1" stopColor="#b58d70" stopOpacity="0"/></radialGradient></defs>
          <circle cx="350" cy="190" r="185" fill="url(#radarGlow)"/>
          {[80,145,210,275].map(r=><circle key={r} cx="350" cy="190" r={r} fill="none" stroke="currentColor" strokeOpacity=".14" strokeWidth=".9"/>)}
          <path d="M0 190 H700 M350 0 V390" fill="none" stroke="currentColor" strokeOpacity=".12" strokeDasharray="3 6"/>
          <path d="M88 281 C178 255 199 111 354 150 C465 172 487 71 623 109" fill="none" stroke="#f4ae83" strokeWidth="2.4" strokeDasharray="1 0" className="flight-route"/>
          <path d="M88 281 C178 255 199 111 354 150 C465 172 487 71 623 109" fill="none" stroke="#f4ae83" strokeOpacity=".26" strokeWidth="10"/>
          {[[88,281,"LAX"],[354,150,"DFW"],[623,109,"JFK"]].map(([x,y,l])=><g key={String(l)}><circle cx={x} cy={y} r="6" fill="#111c1f" stroke="#f4ae83" strokeWidth="2"/><circle cx={x} cy={y} r="13" fill="none" stroke="#f4ae83" strokeOpacity=".32"/><text x={Number(x)+13} y={Number(y)-13} fill="#f3e4d9" fontSize="13" fontFamily="monospace">{l}</text></g>)}
          <g className="plane-float" transform="translate(359 150) rotate(26)"><path d="M0 -18 L5 -5 L24 0 L24 5 L4 4 L5 17 L11 22 L11 25 L0 21 L-11 25 L-11 22 L-5 17 L-4 4 L-24 5 L-24 0 L-5 -5 Z" fill="#ffffff"/></g>
          <text x="26" y="375" fill="#bcb9b3" fontFamily="monospace" fontSize="10">USA AIRSPACE / 2024—2025</text>
        </svg>
      )}
      {project.visual === "irrigation" && (
        <svg viewBox="0 0 700 390" className="art-svg">
          <defs><linearGradient id="soil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9ce9d" stopOpacity=".7"/><stop offset="1" stopColor="#a3b996" stopOpacity=".32"/></linearGradient></defs>
          {Array.from({length:12},(_,i)=> <path key={i} d={`M${70+i*53} 60 Q${25+i*52} 172 ${70+i*53} 327`} fill="none" stroke="#f8f2df" strokeOpacity={i%2===0?.65:.24} strokeWidth="2"/>)}
          {Array.from({length:6},(_,i)=> <path key={i} d={`M25 ${78+i*46} Q310 ${92+i*40} 674 ${79+i*44}`} fill="none" stroke="#f8f2df" strokeOpacity=".2"/>)}
          <path d="M74 285 C164 239 206 297 283 191 S436 112 497 192 S595 269 650 108" fill="none" stroke="#e7e8cc" strokeWidth="3"/>
          <path d="M74 285 C164 239 206 297 283 191 S436 112 497 192 S595 269 650 108 L650 347 L74 347Z" fill="url(#soil)" opacity=".35"/>
          {[74,180,283,389,497,595,650].map((x,i)=><g key={x}><circle cx={x} cy={[285,258,191,137,192,240,108][i]} r={i===3?"9":"5"} fill={i===3?"#f6e1a5":"#f3f0d9"}/><circle cx={x} cy={[285,258,191,137,192,240,108][i]} r="15" stroke="#f3f0d9" fill="none" opacity=".34"/></g>)}
          <g fontFamily="monospace" fontSize="13" fill="#f4f1dd"><text x="56" y="50">SOIL MOISTURE / INDEX</text><text x="482" y="364">LOW  →  HIGH</text></g>
        </svg>
      )}
      {project.visual === "frame" && (
        <svg viewBox="0 0 700 390" className="art-svg">
          <defs><linearGradient id="frameGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#edb29d"/><stop offset="1" stopColor="#514a3d"/></linearGradient></defs>
          <rect x="145" y="55" width="295" height="278" fill="#292826" stroke="#d7b09a" strokeWidth="14"/>
          <rect x="169" y="77" width="245" height="233" fill="url(#frameGlass)"/>
          <path d="M169 260 C216 186 245 243 282 177 S365 178 414 112 V310 H169Z" fill="#8f604d" opacity=".65"/>
          <circle cx="330" cy="143" r="47" fill="#efd3b3" opacity=".72"/>
          <g transform="translate(440 16)"><rect x="0" y="30" width="157" height="269" fill="#eee0d4" opacity=".9" stroke="#d09d82" strokeWidth="2"/><path d="M12 250 Q72 159 145 92 L145 285 H12Z" fill="#d6a894"/><circle cx="92" cy="128" r="34" fill="#f9e4cf"/></g>
          <path d="M439 187 L490 187" stroke="#f0d5c7" strokeWidth="2" strokeDasharray="4 6"/>
          <text x="54" y="363" fill="#eee0d4" fontSize="12" fontFamily="monospace">CHAPTER / 01—03</text>
        </svg>
      )}
      {project.visual === "gap" && (
        <svg viewBox="0 0 700 390" className="art-svg">
          {[0,1,2,3,4].map(i=><g key={i}><path d={`M60 ${70+i*58} H650`} stroke="currentColor" opacity=".14"/></g>)}
          <path d="M64 288 L167 248 L263 265 L359 180 L449 185 L540 108 L643 78" stroke="#e8d7c2" strokeWidth="3" fill="none"/>
          <path d="M64 288 L167 248 L263 265 L359 180 L449 185 L540 108 L643 78 L643 350 L64 350Z" fill="#e8d7c2" opacity=".12"/>
          {[[64,288],[167,248],[263,265],[359,180],[449,185],[540,108],[643,78]].map(([x,y])=><circle key={x} cx={x} cy={y} r="5" fill="#efc5a5"/>)}
          <text x="61" y="57" fill="#f6e2d0" fontFamily="monospace" fontSize="14">DISCLOSURES  /  VALUE  /  SCENARIOS</text>
          <text x="492" y="356" fill="#e8d7c2" fontFamily="monospace" fontSize="11">ANALYSIS IN PROGRESS</text>
        </svg>
      )}
      {project.visual === "energy" && (
        <svg viewBox="0 0 700 390" className="art-svg">
          <path d="M44 330 H661 M44 30 V330" stroke="currentColor" strokeOpacity=".3" fill="none"/>
          {[60,112,164,216,268].map(y=><path key={y} d={`M44 ${y} H661`} stroke="currentColor" strokeDasharray="4 8" strokeOpacity=".13"/>)}
          <path d="M55 308 C184 286 245 245 345 204 S514 129 647 78" fill="none" stroke="#c4dfbc" strokeWidth="3"/>
          <path d="M55 308 C184 291 245 262 345 242 S514 224 647 198" fill="none" stroke="#efe0c7" strokeWidth="2.5"/>
          <path d="M55 308 C184 295 245 279 345 267 S514 286 647 285" fill="none" stroke="#d88b75" strokeWidth="2.5"/>
          <text x="62" y="49" fill="#f8ead6" fontSize="12" fontFamily="monospace">BASE / UPSIDE / DOWNSIDE</text>
          <text x="570" y="364" fill="#f8ead6" fontSize="12" fontFamily="monospace">Y1 — Y4</text>
        </svg>
      )}
      {project.visual === "process" && (
        <svg viewBox="0 0 700 390" className="art-svg" role="img" aria-label="Process diagram">
          <g fill="none" stroke="#aecac0" strokeOpacity=".65" strokeWidth="2"><path d="M115 190H268M355 190H503"/><path d="M278 172l-10 18 10 18 M513 172l-10 18 10 18"/><path d="M330 205V305H555"/></g>
          <g fill="#2c4d48" stroke="#a1c7b8" strokeWidth="2"><rect x="32" y="141" width="180" height="96" rx="6"/><rect x="270" y="141" width="160" height="96" rx="6"/><rect x="492" y="141" width="175" height="96" rx="6"/><rect x="470" y="289" width="165" height="60" rx="5"/></g>
          <g fontFamily="monospace" fontSize="17" fill="#f1e8d8"><text x="65" y="195">INTAKE</text><text x="299" y="195">REVIEW</text><text x="518" y="195">DECISION</text><text x="504" y="325">FOLLOW-UP</text></g>
        </svg>
      )}
      <div className="art-coordinate bottom">{project.category.toUpperCase()} / {project.year}</div>
    </div>
  );
}
