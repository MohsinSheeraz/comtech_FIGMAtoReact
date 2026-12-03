import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { SEO_COLLECTION, type SeoOverride } from "@/lib/page-seo";
import { getSeoPage, getSeoSlugPath, seoPages } from "@/lib/seo-pages";

function parentPath(path: string): string {
  const index = path.lastIndexOf("/");
  return index > 0 ? path.slice(0, index) : "";
}

function defaultRoute(request: NextRequest, page: NonNullable<ReturnType<typeof getSeoPage>>) {
  const pathname = request.nextUrl.pathname;
  const routePath = page.routePath ?? page.path;
  if ((page.aliases ?? []).includes(pathname) && pathname !== page.path) {
    const destination = request.nextUrl.clone();
    destination.pathname = page.path;
    return NextResponse.redirect(destination, 308);
  }
  if (pathname === page.path && routePath !== page.path) {
    const destination = request.nextUrl.clone();
    destination.pathname = routePath;
    return NextResponse.rewrite(destination);
  }
  return NextResponse.next();
}

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  let page = getSeoPage(pathname);
  let override: SeoOverride | null = null;

  try {
    const collection = (await getDb()).collection<SeoOverride>(SEO_COLLECTION);
    if (page) {
      override = await collection.findOne(
        { path: page.path },
        { projection: { _id: 0 } },
      );
    } else {
      const parent = parentPath(pathname);
      const slug = pathname.split("/").pop() ?? "";
      const candidates = seoPages.filter((candidate) => parentPath(candidate.path) === parent);
      if (candidates.length === 0) return NextResponse.next();

      override = await collection.findOne(
        {
          path: { $in: candidates.map((candidate) => candidate.path) },
          $or: [{ slug }, { previousSlugs: slug }],
        },
        { projection: { _id: 0 } },
      );
      if (override) page = candidates.find((candidate) => candidate.path === override?.path);
    }
  } catch (error) {
    console.error("Could not load SEO slug routing overrides.", error);
    return page ? defaultRoute(request, page) : NextResponse.next();
  }

  if (!page) return NextResponse.next();

  const defaultSlug = page.path.split("/").pop() || "";
  const currentSlug = override?.slug || defaultSlug;
  const canonicalPath = getSeoSlugPath(page.path, currentSlug);
  const previousPaths = (override?.previousSlugs ?? []).map((slug) => getSeoSlugPath(page!.path, slug));

  if (pathname !== canonicalPath && (
    pathname === page.path ||
    (page.aliases ?? []).includes(pathname) ||
    previousPaths.includes(pathname)
  )) {
    const destination = request.nextUrl.clone();
    destination.pathname = canonicalPath;
    return NextResponse.redirect(destination, 308);
  }

  const routePath = page.routePath ?? page.path;
  if (pathname === canonicalPath && canonicalPath !== routePath) {
    const destination = request.nextUrl.clone();
    destination.pathname = routePath;
    return NextResponse.rewrite(destination);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|admin|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
