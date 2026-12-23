import { SITE_URL } from "@/lib/constants";

export default function robots() {
   return {
      rules: {
         userAgent: "*",
         allow: "/",
         disallow: ["/admin/", "/api/"], // Exclude private admin pages and API endpoints from indexing
      },
      sitemap: `${SITE_URL}/sitemap.xml`,
   };
}
