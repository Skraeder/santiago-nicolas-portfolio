import type {Metadata,Viewport} from "next";
import "./globals.css";
import "./polish.css";
export const metadata:Metadata={
 metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL?`https://${process.env.VERCEL_URL}`:"http://localhost:3000")),
 title:{default:"Santiago Nicolás Roldán | Selected Works",template:"%s | S/N Selected Works"},
 description:"Portfolio of Santiago Nicolás Roldán Schroeder — data science, big data, analytics, finance and digital product design. Research-led, interactive case studies.",
 applicationName:"S/N Selected Works",
 keywords:["Santiago Nicolás Roldán","Data Science","Big Data","PySpark","Machine Learning","Financial Modeling","Product Design","Portfolio"],
 authors:[{name:"Santiago Nicolás Roldán Schroeder"}],
 openGraph:{type:"website",locale:"en_US",title:"S/N — Selected Works",description:"Data, engineering and products you can actually explore.",images:[{url:"/og-cover.png",width:1200,height:630,alt:"S/N Selected Works — Santiago Nicolás Roldán"}]},
 twitter:{card:"summary_large_image",title:"S/N — Selected Works",images:["/og-cover.png"]},
 robots:{index:true,follow:true},
};
export const viewport:Viewport={width:"device-width",initialScale:1,themeColor:"#f5f2eb"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
