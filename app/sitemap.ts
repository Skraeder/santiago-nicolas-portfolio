import type {MetadataRoute} from 'next';import {projects} from '@/data/projects';
export default function sitemap():MetadataRoute.Sitemap{
 const base=process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL?`https://${process.env.VERCEL_URL}`:'http://localhost:3000');
 return ['','/projects','/about',...projects.map(p=>`/projects/${p.slug}`)].map(url=>({url:`${base}${url}`,changeFrequency:'monthly',priority:url===''?1:.7}));
}
