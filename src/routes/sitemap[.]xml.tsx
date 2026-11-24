import { createFileRoute } from "@tanstack/react-router";

const BASE_URL = "https://shreekanharo.lovable.app";

const URLS = [
  { loc: "/", priority: "1.0", changefreq: "weekly" },
  { loc: "/about", priority: "0.8", changefreq: "monthly" },
  { loc: "/services", priority: "0.9", changefreq: "weekly" },
  { loc: "/ro-water-purifier", priority: "0.9", changefreq: "weekly" },
  { loc: "/cctv-camera", priority: "0.9", changefreq: "weekly" },
  { loc: "/cctv-installation-jaipur", priority: "0.9", changefreq: "weekly" },
  { loc: "/plumbing", priority: "0.9", changefreq: "weekly" },
  { loc: "/book-service", priority: "0.8", changefreq: "monthly" },
  { loc: "/troubleshooting", priority: "0.7", changefreq: "monthly" },
  { loc: "/ro-service-near-me-jaipur", priority: "0.9", changefreq: "weekly" },
  { loc: "/ro-maintenance-guide", priority: "0.8", changefreq: "monthly" },
  { loc: "/contact", priority: "0.8", changefreq: "monthly" },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const Route = createFileRoute("/sitemap.xml")(({
  server: {
    handlers: {
      GET: async () => {
        const lastmod = new Date().toISOString().split("T")[0];
        const urls = URLS.map(
          (u) =>
            `  <url>\n    <loc>${BASE_URL}${u.loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
        ).join("\n");

        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;

        return new Response(sitemap, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}) as any);
