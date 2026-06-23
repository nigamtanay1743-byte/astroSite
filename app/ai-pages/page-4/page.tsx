import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AiPageTemplate from "@/app/component/pages/AiPageTemplate";
import { aiPages } from "@/app/content/ai-pages-content";

const page = aiPages["page-4"];

export const metadata: Metadata = {
  title: "Page 4 · Model Strategy | Astrenox",
  description: page.hero.description,
};

export default function AiPage4() {
  if (!page) notFound();
  return <AiPageTemplate page={page} />;
}
