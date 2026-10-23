import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap { const base=process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000"; return ["","flights","hotels","destinations","about","contact","privacy","terms","faq"].map(path=>({url:path?`${base}/${path}`:base,lastModified:new Date()})); }
