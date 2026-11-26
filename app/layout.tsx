import type {Metadata,Viewport} from "next";
import "./globals.css";
import "./polish.css";
import "./atelier.css";
import "./ns-system.css";
export const metadata:Metadata={
 metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL?`https://${process.env.VERCEL_URL}`:"http://localhost:3000")),
 title:{default:"Nicolás Schroeder | Selected Work",template:"%s | NS/ Selected Work"},
 description:"Portfolio of Nicolás Schroeder — data science, big data, analytics, finance and digital product design. Research-led, interactive case studies.",
 applicationName:"NS/ Selected Work",
 keywords:["Nicolás Schroeder","Data Science","Big Data","PySpark","Machine Learning","Financial Modeling","Product Design","Portfolio"],
 authors:[{name:"Nicolás Schroeder"}],
 openGraph:{type:"website",locale:"en_US",title:"NS/ — Selected Work",description:"Data, engineering and products you can actually explore.",images:[{url:"/og-cover.png",width:1200,height:630,alt:"NS/ Selected Work — Nicolás Schroeder"}]},
 twitter:{card:"summary_large_image",title:"NS/ — Selected Work",images:["/og-cover.png"]},
 robots:{index:true,follow:true},
};
export const viewport:Viewport={width:"device-width",initialScale:1,themeColor:"#101113"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
