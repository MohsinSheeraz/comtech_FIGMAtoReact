import { squareRows, type Block } from "@/lib/post-code";

/* Turns pasted content (a web page, Word, Google Docs, plain text) into editor blocks.
   - HTML keeps its structure: h1 -> H1, h2 -> H2, h3 to h6 -> H3, lists, quotes, tables, pictures.
   - Plain text: lines that look like headings become headings (first H1, second H2, the rest H3);
     "# ", "- " and "1. " markers are understood. The block style menu fixes any guess. */

const clean = (s: string) => s.replace(/\s+/g, " ").trim();

const HEAD: Record<string, "h1" | "h2" | "h3"> = {
    h1: "h1",
    h2: "h2",
    h3: "h3",
    h4: "h3",
    h5: "h3",
    h6: "h3",
};

function fromHtml(html: string): Block[] {
    const doc = new DOMParser().parseFromString(html, "text/html");
    const out: Block[] = [];
    let run = ""; // loose text between block elements

    const flush = () => {
        const t = clean(run);
        run = "";
        if (t) out.push({ t: "p", text: t });
    };

    // a short paragraph that is entirely bold reads as a sub-heading (Word / Docs habit)
    const boldOnly = (el: Element) => {
        const text = clean(el.textContent ?? "");
        if (!text || text.length > 90) return false;
        const strong = clean([...el.querySelectorAll("strong,b")].map((x) => x.textContent ?? "").join(" "));
        return strong.length > 0 && strong.length >= text.length - 2;
    };

    const walk = (node: Node) => {
        if (node.nodeType === Node.TEXT_NODE) {
            run += node.textContent ?? "";
            return;
        }
        if (node.nodeType !== Node.ELEMENT_NODE) return;
        const el = node as Element;
        const tag = el.tagName.toLowerCase();

        if (["script", "style", "noscript", "svg", "nav", "footer", "form", "button", "iframe"].includes(tag)) return;

        if (HEAD[tag]) {
            flush();
            const t = clean(el.textContent ?? "");
            if (t) out.push({ t: HEAD[tag], text: t });
            return;
        }
        if (tag === "ul" || tag === "ol") {
            flush();
            const items = [...el.children]
                .filter((c) => c.tagName.toLowerCase() === "li")
                .map((li) => clean(li.textContent ?? ""))
                .filter(Boolean);
            if (items.length) out.push({ t: tag, items });
            return;
        }
        if (tag === "blockquote") {
            flush();
            const t = clean(el.textContent ?? "");
            if (t) out.push({ t: "quote", text: t });
            return;
        }
        if (tag === "table") {
            flush();
            const rows = [...(el as HTMLTableElement).rows].map((tr) => [...tr.cells].map((c) => clean(c.textContent ?? "")));
            if (rows.some((r) => r.length)) out.push({ t: "table", rows: squareRows(rows) });
            return;
        }
        if (tag === "hr") {
            flush();
            out.push({ t: "hr" });
            return;
        }
        if (tag === "img") {
            flush();
            const src = (el as HTMLImageElement).getAttribute("src") ?? "";
            if (/^https?:\/\//i.test(src)) out.push({ t: "img", src, alt: el.getAttribute("alt") ?? "" });
            return;
        }
        if (tag === "br") {
            flush();
            return;
        }
        if (tag === "p") {
            flush();
            const imgs = el.querySelectorAll("img");
            if (imgs.length && !clean(el.textContent ?? "")) {
                imgs.forEach((im) => walk(im));
                return;
            }
            const t = clean(el.textContent ?? "");
            if (!t) return;
            out.push(boldOnly(el) ? { t: "h3", text: t } : { t: "p", text: t });
            return;
        }
        // containers (div, section, article, span, body, figure...): look inside
        const blockish = ["div", "section", "article", "main", "figure", "body", "header", "aside", "li", "td", "th"].includes(tag);
        if (blockish) flush();
        el.childNodes.forEach(walk);
        if (blockish) flush();
    };

    doc.body.childNodes.forEach(walk);
    flush();
    return out;
}

const isLong = (l: string) => l.length > 110 || /[.!?]["')\]]?$/.test(l);

function fromText(text: string): Block[] {
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const out: Block[] = [];
    let list: { t: "ul" | "ol"; items: string[] } | null = null;
    let headings = 0;
    const articleLike = lines.some(isLong);

    const endList = () => {
        if (list) out.push(list);
        list = null;
    };

    lines.forEach((line, i) => {
        const h = line.match(/^(#{1,6})\s+(.*)$/);
        if (h) {
            endList();
            const lvl = h[1].length;
            out.push({ t: lvl === 1 ? "h1" : lvl === 2 ? "h2" : "h3", text: h[2].trim() });
            headings++;
            return;
        }
        const ul = line.match(/^[-*•–]\s+(.*)$/);
        const ol = line.match(/^\d{1,2}[.)]\s+(.*)$/);
        if (ul || ol) {
            const t = ul ? "ul" : "ol";
            if (!list || list.t !== t) {
                endList();
                list = { t, items: [] };
            }
            list.items.push((ul ?? ol)![1].trim());
            return;
        }
        endList();
        const next = lines[i + 1];
        const headingLike =
            articleLike && line.length <= 90 && !isLong(line) && !/[,;:]$/.test(line) && !!next && (isLong(next) || next.length > line.length || /^([-*•–]|\d{1,2}[.)])\s+/.test(next));
        if (headingLike) {
            out.push({ t: headings === 0 ? "h1" : headings === 1 ? "h2" : "h3", text: line });
            headings++;
        } else {
            out.push({ t: "p", text: line });
        }
    });
    endList();
    return out;
}

/* null when the clipboard holds nothing worth splitting (a single line, an image file...) */
export function parsePaste(cd: DataTransfer): Block[] | null {
    const html = cd.getData("text/html");
    let blocks: Block[] | null = null;
    if (html && /<(h[1-6]|ul|ol|table|blockquote|p|div|br|img)[\s>/]/i.test(html)) {
        const b = fromHtml(html);
        if (b.length > 1 || (b.length === 1 && b[0].t !== "p")) blocks = b;
    }
    if (!blocks) {
        const text = cd.getData("text/plain");
        if (/\r?\n/.test(text.trim())) {
            const b = fromText(text);
            if (b.length > 1) blocks = b;
        }
    }
    return blocks && blocks.length ? blocks : null;
}
