import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Santiago Nicolás Roldán — Data, Engineering & Design",
  description: "Selected research and case studies at the intersection of data science, business analytics, finance and product engineering.",
  robots: { index: true, follow: true },
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en"><body>{children}</body></html>;
}
