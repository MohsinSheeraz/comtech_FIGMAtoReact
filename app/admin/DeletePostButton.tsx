"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

export function DeletePostButton({
    slug,
    title,
}: {
    slug: string;
    title: string;
}) {
    const router = useRouter();
    const [pending, startTransition] = useTransition();
    const [error, setError] = useState("");

    const remove = () => {
        if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;

        setError("");
        startTransition(async () => {
            try {
                const response = await fetch(
                    `/api/admin/post?slug=${encodeURIComponent(slug)}`,
                    { method: "DELETE" },
                );
                const result = await response.json();
                if (!response.ok || !result.ok) {
                    setError(result.error ?? "Couldn't delete the post.");
                    return;
                }
                router.refresh();
            } catch {
                setError("Couldn't reach the server.");
            }
        });
    };

    return (
        <span className="inline-flex flex-col items-end">
            <button
                type="button"
                onClick={remove}
                disabled={pending}
                className="ml-5 text-[14px] text-red-300 hover:underline disabled:opacity-50"
            >
                {pending ? "Deleting…" : "Delete"}
            </button>
            {error && (
                <span role="alert" className="mt-1 text-[12px] text-red-300">
                    {error}
                </span>
            )}
        </span>
    );
}
