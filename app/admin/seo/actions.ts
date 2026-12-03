"use server";

import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/admin-auth";
import { getDb } from "@/lib/mongodb";
import { SEO_COLLECTION, type SeoOverride } from "@/lib/page-seo";
import { getSeoPage, getSeoSlugPath, reservedSeoPaths, seoPages } from "@/lib/seo-pages";

export type SaveSeoResult = { ok: true; updatedAt: string | null } | { ok: false; error: string };

const MAX_TITLE = 200;
const MAX_DESCRIPTION = 500;
const MAX_SLUG = 80;

/** Save a page's meta slug/title/description. Blank values fall back to the page defaults. */
export async function saveSeo(path: string, slug: string, title: string, description: string): Promise<SaveSeoResult> {
    if (!(await isAdmin())) return { ok: false, error: "Your session expired. Log in again." };

    const page = getSeoPage(path);
    if (!page) return { ok: false, error: "Unknown page." };

    const defaultSlug = page.path.split("/").pop() || "";
    const normalizedSlug = slug.trim().toLowerCase() || defaultSlug;
    if (normalizedSlug.length > MAX_SLUG) return { ok: false, error: `Slug is over ${MAX_SLUG} characters.` };
    if (normalizedSlug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(normalizedSlug)) {
        return { ok: false, error: "Slug can contain only lowercase letters, numbers, and single hyphens." };
    }

    const t = title.replace(/\s+/g, " ").trim();
    const d = description.replace(/\s+/g, " ").trim();
    if (t.length > MAX_TITLE) return { ok: false, error: `Title is over ${MAX_TITLE} characters.` };
    if (d.length > MAX_DESCRIPTION) return { ok: false, error: `Description is over ${MAX_DESCRIPTION} characters.` };

    let updatedAt: Date | null = null;
    try {
        const col = (await getDb()).collection<SeoOverride>(SEO_COLLECTION);
        const docs = await col.find({}, { projection: { _id: 0 } }).toArray();
        const overrides = new Map<string, SeoOverride>();
        for (const doc of docs) {
            const canonicalPath = getSeoPage(doc.path)?.path ?? doc.path;
            if (doc.path === canonicalPath || !overrides.has(canonicalPath)) {
                overrides.set(canonicalPath, doc);
            }
        }
        const nextPath = getSeoSlugPath(page.path, normalizedSlug);

        if (
            nextPath === page.routePath ||
            (page.aliases ?? []).includes(nextPath) ||
            reservedSeoPaths.includes(nextPath)
        ) {
            return { ok: false, error: "That slug conflicts with an existing page URL." };
        }

        for (const otherPage of seoPages) {
            if (otherPage.path === page.path) continue;
            const otherOverride = overrides.get(otherPage.path);
            const otherSlug = otherOverride?.slug || otherPage.path.split("/").pop() || "";
            const occupiedPaths = [
                otherPage.path,
                otherPage.routePath,
                ...(otherPage.aliases ?? []),
                getSeoSlugPath(otherPage.path, otherSlug),
                ...(otherOverride?.previousSlugs ?? []).map((oldSlug) => getSeoSlugPath(otherPage.path, oldSlug)),
            ];
            if (occupiedPaths.includes(nextPath)) {
                return { ok: false, error: "That slug is already used by another page." };
            }
        }

        const currentOverride = overrides.get(page.path);
        const previousSlugs = new Set(currentOverride?.previousSlugs ?? []);
        const oldSlug = currentOverride?.slug || defaultSlug;
        if (oldSlug !== normalizedSlug) previousSlugs.add(oldSlug);
        previousSlugs.delete(normalizedSlug);

        // Store only values that differ from their defaults.
        const custom = {
            slug: normalizedSlug === defaultSlug ? "" : normalizedSlug,
            title: t === page.title ? "" : t,
            description: d === page.description ? "" : d,
            previousSlugs: [...previousSlugs].filter(Boolean),
        };
        if (!custom.slug && !custom.title && !custom.description && !custom.previousSlugs.length) {
            await col.deleteOne({ path });
        } else {
            updatedAt = new Date();
            await col.updateOne({ path }, { $set: { path, ...custom, updatedAt } }, { upsert: true });
        }
        if (page.aliases?.length) {
            await col.deleteMany({ path: { $in: page.aliases } });
        }
    } catch {
        return { ok: false, error: "Couldn't save to the database. Check MONGODB_URI." };
    }

    // rebuild the page now so the new tags are live on the next visit
    for (const p of [page.path, page.routePath, ...(page.aliases ?? []), getSeoSlugPath(page.path, normalizedSlug)]) {
        if (p) revalidatePath(p);
    }
    revalidatePath("/admin/seo");
    revalidatePath("/sitemap.xml");

    return { ok: true, updatedAt: updatedAt?.toISOString() ?? null };
}
