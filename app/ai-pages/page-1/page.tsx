import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AiPage1SectionDeck from "@/app/component/pages/AiPage1SectionDeck";
import AiPageTemplate from "@/app/component/pages/AiPageTemplate";
import { aiPages } from "@/app/content/ai-pages-content";

const page = aiPages["page-1"];

export const metadata: Metadata = {
  title: "AI Engineering and Development | Astrenox",
  description: page.hero.description,
};

export default function AiPage1() {
  if (!page) notFound();

  return (
    <AiPageTemplate
      page={page}
      theme="dark"
      hideDefaultContent
      hideHero
      afterHero={<AiPage1SectionDeck />}
    />
  );
}
