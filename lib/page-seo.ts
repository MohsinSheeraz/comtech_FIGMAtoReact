import { cache } from "react";
import type { Metadata } from "next";
import { getDb } from "@/lib/mongodb";
import { DEFAULT_OG_IMAGE_URL } from "@/lib/og-image";
import { getSeoPage, getSeoSlugPath } from "@/lib/seo-pages";

export const SEO_COLLECTION = "page_seo";

/** An admin edit for one page. An empty string means "use the default". */
export type SeoOverride = {
  path: string;
  slug?: string;
  previousSlugs?: string[];
  title: string;
  description: string;
  updatedAt: Date;
};

// one read per render; the site keeps its default titles if the database is down
export const getSeoOverrides = cache(async (): Promise<Map<string, SeoOverride>> => {
  try {
    const docs = await (await getDb())
      .collection<SeoOverride>(SEO_COLLECTION)
      .find({}, { projection: { _id: 0 } })
      .toArray();
    const overrides = new Map<string, SeoOverride>();
    for (const doc of docs) {
      const canonicalPath = getSeoPage(doc.path)?.path ?? doc.path;
      if (doc.path === canonicalPath || !overrides.has(canonicalPath)) {
        overrides.set(canonicalPath, doc);
      }
    }
    return overrides;
  } catch {
    return new Map();
  }
});

/**
 * Metadata for a page listed in lib/seo-pages.ts: its default title and description,
 * replaced by whatever was saved in /admin/seo. Open Graph and Twitter copies follow along.
 */
export async function pageMetadata(path: string, extra: Metadata = {}): Promise<Metadata> {
  const page = getSeoPage(path);
  const override = page ? (await getSeoOverrides()).get(page.path) : undefined;
  const title = override?.title || page?.title;
  const description = override?.description || page?.description;
  const canonicalPath = page
    ? getSeoSlugPath(page.path, override?.slug || page.path.split("/").pop() || "")
    : path;
  const text = { ...(title && { title }), ...(description && { description }) };
  const canonicalUrl = new URL(canonicalPath, "https://comtech.net.pk").toString();
  const socialTitle = title || "Comtech Associates | IT Solutions Provider in Pakistan";
  const socialDescription =
    description?.trim() ||
    "Comtech Associates delivers Cisco networking, cybersecurity, data center, and managed IT services across Pakistan, with 1000+ projects delivered.";

  return {
    ...extra,
    ...text,
    alternates: {
      ...extra.alternates,
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      siteName: "Comtech Associates",
      locale: "en_PK",
      title: socialTitle,
      description: socialDescription,
      url: canonicalUrl,
      images: [
        {
          url: DEFAULT_OG_IMAGE_URL,
          width: 1200,
          height: 630,
          alt: "Comtech Associates IT solutions across Pakistan",
        },
      ],
      ...extra.openGraph,
      ...text,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [DEFAULT_OG_IMAGE_URL],
      ...extra.twitter,
      ...text,
    },
  };
}
