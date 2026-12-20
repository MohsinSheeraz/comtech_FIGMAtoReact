import type { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata(): Promise<Metadata> {
  return {};
}

export default function ArchivedCaseStudy() {
  notFound();
}
