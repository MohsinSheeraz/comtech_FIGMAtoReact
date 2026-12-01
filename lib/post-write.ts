import type { UpdateFilter } from "mongodb";
import { getDb } from "@/lib/mongodb";
import type { Post } from "@/lib/posts";

type Doc = Partial<Post> & {
    slug: string;
    createdAt?: Date;
    updatedAt?: Date;
    deleted?: boolean;
};

const col = async () => (await getDb()).collection<Doc>("posts");

// drops undefined fields (Mongo would store them as null)
const clean = (p: Post) => JSON.parse(JSON.stringify(p)) as Post;

// false = a post with this slug already exists
export async function createPost(post: Post): Promise<boolean> {
    const c = await col();
    await c.createIndex({ slug: 1 }, { unique: true });
    const now = new Date();
    const restored = await c.updateOne(
        { slug: post.slug, deleted: true },
        {
            $set: { ...clean(post), createdAt: now, updatedAt: now },
            $unset: { deleted: "" },
        },
    );
    if (restored.matchedCount) return true;

    try {
        await c.insertOne({ ...clean(post), createdAt: now, updatedAt: now });
        return true;
    } catch (e) {
        if ((e as { code?: number }).code === 11000) return false;
        throw e;
    }
}

// updates the post, or copies an old file-based post into Mongo the first time it is saved
export async function updatePost(post: Post): Promise<void> {
    const c = await col();
    await c.createIndex({ slug: 1 }, { unique: true });
    const now = new Date();
    const doc = clean(post);

    const unset: Record<string, ""> = { deleted: "" };
    if (doc.author === undefined) unset.author = "";

    const update: UpdateFilter<Doc> = {
        $set: { ...doc, updatedAt: now },
        $setOnInsert: { createdAt: now },
        $unset: unset,
    };

    await c.updateOne({ slug: doc.slug }, update, { upsert: true });
}

export async function deletePost(slug: string): Promise<void> {
    const c = await col();
    await c.createIndex({ slug: 1 }, { unique: true });
    await c.replaceOne(
        { slug },
        { slug, deleted: true, updatedAt: new Date() },
        { upsert: true },
    );
}