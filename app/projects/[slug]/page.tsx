import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { ProjectDetail } from "@/components/ProjectDetail";

export function generateStaticParams() { return projects.map(p => ({slug:p.slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const project=projects.find(p=>p.slug===slug);
  return {title: project ? `${project.name} — Santiago Nicolás Roldán` : "Project not found"};
}
export default async function ProjectPage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const project=projects.find(p=>p.slug===slug);
  if(!project) notFound();
  const index=projects.findIndex(p=>p.slug===slug);
  return <ProjectDetail project={project} next={projects[(index+1)%projects.length]}/>;
}
