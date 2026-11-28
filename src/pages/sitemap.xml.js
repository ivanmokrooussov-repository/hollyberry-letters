import { absolutePage, allRoutes, alternatesFor } from "../lib/routes.js";

export function GET() {
  const urls = allRoutes()
    .map(({ locale, pageId }) => {
      const links = alternatesFor(pageId)
        .map((link) => `    <xhtml:link rel="alternate" hreflang="${link.hreflang}" href="${link.href}"/>`)
        .join("\n");
      return `  <url>\n    <loc>${absolutePage(locale, pageId)}</loc>\n${links}\n  </url>`;
    })
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
