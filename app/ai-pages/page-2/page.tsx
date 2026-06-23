import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AiPage2SectionDeck from "@/app/component/pages/AiPage2SectionDeck";
import AiPageTemplate from "@/app/component/pages/AiPageTemplate";
import { aiPages } from "@/app/content/ai-pages-content";

const page = aiPages["page-2"];

export const metadata: Metadata = {
  title: "AI Transformation Engineering | Astrenox",
  description: page.hero.description,
};

export default function AiPage2() {
  if (!page) notFound();

  return (
    <AiPageTemplate
      page={page}
      theme="dark"
      hideDefaultContent
      hideHero
      afterHero={<AiPage2SectionDeck />}
    />
  );
}
