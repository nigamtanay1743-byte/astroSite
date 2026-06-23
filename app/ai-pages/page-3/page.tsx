import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AiPage3SectionDeck from "@/app/component/pages/AiPage3SectionDeck";
import AiPageTemplate from "@/app/component/pages/AiPageTemplate";
import { aiPages } from "@/app/content/ai-pages-content";

const page = aiPages["page-3"];

export const metadata: Metadata = {
  title: "AI Enablement Training | Astrenox",
  description: page.hero.description,
};

export default function AiPage3() {
  if (!page) notFound();

  return (
    <AiPageTemplate
      page={page}
      theme="dark"
      hideDefaultContent
      hideHero
      afterHero={<AiPage3SectionDeck />}
    />
  );
}
