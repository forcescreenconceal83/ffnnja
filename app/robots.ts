// free signals: https://194-242-56-10.sslip.io/m/gh
import type { MetadataRoute } from "next";
import { SITE } from "@/lib/paths";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/profile/"] },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
