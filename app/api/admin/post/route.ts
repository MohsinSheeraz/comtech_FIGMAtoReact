import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/admin-auth";
import { getPost, isDynamicPost } from "@/lib/posts";
import { readPostForm, toPost } from "@/lib/post-form";
import { deleteImage, imageErrorMessage, readImage, saveImage } from "@/lib/post-image";
import { createPost, deletePost } from "@/lib/post-write";

export const runtime = "nodejs";

const fail = (error: string, status = 400) =>
    NextResponse.json({ ok: false, error }, { status });

export async function POST(req: Request) {
    if (!(await isAdmin())) return fail("You're not logged in.", 401);

    const fd = await req.formData();
    const parsed = readPostForm(fd);
    if ("error" in parsed) return fail(parsed.error);
    const { form } = parsed;

    if (await getPost(form.slug)) return fail("A post with this slug already exists.");

    const img = await readImage(fd);
    if (!img) return fail("Add a cover image (upload or URL).");
    if ("error" in img) return fail(img.error);

    const thumbnail = await readImage(
        fd,
        "thumbnailImageFile",
        "thumbnailImageUrl",
    );
    if (thumbnail && "error" in thumbnail) return fail(thumbnail.error);

    let image: string;
    let thumbnailImage = "";
    try {
        image = await saveImage(form.slug, img);
    } catch (e) {
        return fail(imageErrorMessage(e), 500);
    }

    if (thumbnail) {
        try {
            thumbnailImage = await saveImage(`${form.slug}-thumbnail`, thumbnail);
        } catch (e) {
            await deleteImage(image);
            return fail(imageErrorMessage(e), 500);
        }
    }

    try {
        const ok = await createPost(toPost(form, image, thumbnailImage));
        if (!ok) {
            await deleteImage(image);
            if (thumbnailImage) await deleteImage(thumbnailImage);
            return fail("A post with this slug already exists.");
        }
    } catch {
        await deleteImage(image);
        if (thumbnailImage) await deleteImage(thumbnailImage);
        return fail("Couldn't save to the database.", 500);
    }

    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true, slug: form.slug });
}

export async function DELETE(req: Request) {
    if (!(await isAdmin())) return fail("You're not logged in.", 401);

    const slug = new URL(req.url).searchParams.get("slug")?.trim();
    if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        return fail("A valid post slug is required.");
    }

    const post = await getPost(slug);
    if (!post || !isDynamicPost(post)) return fail("Post not found.", 404);

    try {
        await deletePost(slug);
    } catch (e) {
        console.error("Couldn't delete post from the database:", e);
        return fail("Couldn't delete the post.", 500);
    }

    await deleteImage(post.image);
    if (post.thumbnailImage) await deleteImage(post.thumbnailImage);

    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
}