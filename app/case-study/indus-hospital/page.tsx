import type { Metadata } from "next";
import { notFound } from "next/navigation";

/* Archived: this client now sits in "More Client Projects" on /case-study. Restore from git history if asked. */
export async function generateMetadata(): Promise<Metadata> {
  return {};
}

export default function ArchivedCaseStudy() {
  notFound();
}
