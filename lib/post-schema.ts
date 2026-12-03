// the "Post schema" (JSON-LD) that tells Google and AI search what a post is

export const SITE_URL = "https://comtech.net.pk";

export const SCHEMA_TYPES = [
    { id: "BlogPosting", label: "Blog post" },
    { id: "Article", label: "Article" },
    { id: "NewsArticle", label: "News article" },
    { id: "none", label: "Off (no schema on this post)" },
] as const;

export type SchemaType = (typeof SCHEMA_TYPES)[number]["id"];
export type PostSchema = { type: SchemaType; faq: { q: string; a: string }[] };

export const DEFAULT_SCHEMA: PostSchema = { type: "BlogPosting", faq: [] };

// checks what the editor sends: a known type, and only FAQ rows that have both a question and an answer
export function normSchema(x: unknown): PostSchema {
    const o = (x ?? {}) as { type?: unknown; faq?: unknown };
    const type = SCHEMA_TYPES.find((t) => t.id === o.type)?.id ?? DEFAULT_SCHEMA.type;
    const cut = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
    const faq = Array.isArray(o.faq)
        ? o.faq
              .map((r) => ({ q: cut((r as { q?: unknown })?.q, 300), a: cut((r as { a?: unknown })?.a, 2000) }))
              .filter((r) => r.q && r.a)
              .slice(0, 20)
        : [];
    return { type, faq };
}

export type SchemaInput = {
    slug: string;
    title: string;
    description: string;
    image: string;
    authors: string[];
    date: string; // DD-MM-YYYY
    category: string;
    keywords: string[];
};

const absolute = (u: string) => {
    try {
        return new URL(u, SITE_URL).toString();
    } catch {
        return "";
    }
};

// "DD-MM-YYYY" -> "YYYY-MM-DD"
const iso = (dmy: string) => (/^\d{2}-\d{2}-\d{4}$/.test(dmy) ? dmy.split("-").reverse().join("-") : undefined);

// the JSON-LD object for one post, or null when the schema is switched off
export function buildSchema(i: SchemaInput, s: PostSchema): object | null {
    if (s.type === "none") return null;
    const url = `${SITE_URL}/blog/${i.slug}`;
    const org = { "@type": "Organization", name: "Comtech Associates", url: SITE_URL };
    const image = i.image ? absolute(i.image) : "";

    const article = {
        "@type": s.type,
        "@id": `${url}#article`,
        headline: i.title.slice(0, 110),
        description: i.description,
        image: image ? [image] : undefined,
        author: i.authors.length ? i.authors.map((name) => ({ "@type": "Person", name })) : org,
        publisher: org,
        datePublished: iso(i.date),
        dateModified: iso(i.date),
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        articleSection: i.category || undefined,
        keywords: i.keywords.length ? i.keywords.join(", ") : undefined,
    };

    const graph: object[] = [article];
    if (s.faq.length)
        graph.push({
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            mainEntity: s.faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
        });
    return { "@context": "https://schema.org", "@graph": graph };
}

export type ParsedSchema = {
    type?: SchemaType;
    title?: string;
    description?: string;
    image?: string;
    authors: string[];
    date?: string; // YYYY-MM-DD
    category?: string;
    keywords?: string; // "a, b, c"
    slug?: string;
    articleBody?: string;
    faq: { q: string; a: string }[];
};

type Node = Record<string, unknown>;
const ARTICLE_TYPES: string[] = ["BlogPosting", "Article", "NewsArticle"];

const asArray = <T,>(v: T | T[] | undefined | null): T[] => (v == null ? [] : Array.isArray(v) ? v : [v]);
const txt = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const plain = (s: string) => s.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
const typesOf = (n: Node) => asArray(n["@type"]).map(String);

// accepts the bare JSON, an array, an @graph, or the whole <script type="application/ld+json"> tag
export function parseSchemaInput(raw: string): ParsedSchema | { error: string } {
    const text = raw.replace(/<\/?script[^>]*>/gi, "").trim();
    if (!text) return { error: "Paste a schema first." };

    let json: unknown;
    try {
        json = JSON.parse(text);
    } catch {
        return { error: "That isn't valid JSON. Paste the full schema, with or without the <script> tag." };
    }

    const nodes: Node[] = [];
    const walk = (v: unknown) => {
        if (Array.isArray(v)) return v.forEach(walk);
        if (v && typeof v === "object") {
            const o = v as Node;
            if (o["@graph"]) walk(o["@graph"]);
            nodes.push(o);
        }
    };
    walk(json);

    const article = nodes.find((n) => typesOf(n).some((t) => ARTICLE_TYPES.includes(t)));
    const faqNode = nodes.find((n) => typesOf(n).includes("FAQPage"));
    if (!article && !faqNode) return { error: "No Article, BlogPosting, NewsArticle or FAQPage found in that schema." };

    const faq = faqNode
        ? asArray(faqNode.mainEntity as Node | Node[])
              .flatMap((q) => {
                  const name = plain(txt(q?.name));
                  const a = plain(txt((q?.acceptedAnswer as Node | undefined)?.text));
                  return name && a ? [{ q: name.slice(0, 300), a: a.slice(0, 2000) }] : [];
              })
              .slice(0, 20)
        : [];

    const out: ParsedSchema = { authors: [], faq };
    if (article) {
        out.type = typesOf(article).find((t) => ARTICLE_TYPES.includes(t)) as SchemaType;
        out.title = txt(article.headline) || txt(article.name) || undefined;
        out.description = txt(article.description) || undefined;
        out.category = txt(article.articleSection) || undefined;
        out.keywords = asArray(article.keywords as string | string[]).map(String).join(", ") || undefined;
        out.articleBody = txt(article.articleBody) || undefined;

        const img = asArray(article.image as unknown)[0];
        out.image = typeof img === "string" ? img : txt((img as Node | undefined)?.url) || undefined;

        out.authors = asArray(article.author as unknown)
            .filter((x) => typeof x === "string" || !typesOf(x as Node).includes("Organization"))
            .map((x) => (typeof x === "string" ? x.trim() : txt((x as Node).name)))
            .filter(Boolean);

        const d = txt(article.datePublished).slice(0, 10);
        out.date = /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : undefined;

        const main = article.mainEntityOfPage;
        const ids = [typeof main === "string" ? main : txt((main as Node | undefined)?.["@id"]), txt(article["@id"]), txt(article.url)];
        for (const id of ids) {
            const m = /\/blog\/([a-z0-9]+(?:-[a-z0-9]+)*)/.exec(id);
            if (m) {
                out.slug = m[1];
                break;
            }
        }
    }
    return out;
}