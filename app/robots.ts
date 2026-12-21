import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  // NOINDEX=1 marks the staging build: keep every crawler out
  if (process.env.NOINDEX === "1") {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/*?_rsc="],
      },
    ],
    sitemap: "https://comtech.net.pk/sitemap.xml",
  };
}
