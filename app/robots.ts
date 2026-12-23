import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://issue-pilot-one.vercel.app";

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/explore", "/repo/"],
        disallow: ["/api/", "/auth/"],
      },
    ],
    sitemap: `${baseUrl.replace(/\/$/, "")}/sitemap.xml`,
  };
}
