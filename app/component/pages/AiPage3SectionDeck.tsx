"use client";

import { ArrowRight } from "lucide-react";
import AiPageSectionDeck from "@/app/component/pages/AiPageSectionDeck";
import EnablementArchitecture from "@/app/component/pages/ai-page-3/EnablementArchitecture";
import EnablementArtifacts from "@/app/component/pages/ai-page-3/EnablementArtifacts";
import EnablementCTA from "@/app/component/pages/ai-page-3/EnablementCTA";
import EnablementPhilosophy from "@/app/component/pages/ai-page-3/EnablementPhilosophy";
import TrainingTracks from "@/app/component/pages/ai-page-3/TrainingTracks";
import LiquidButton from "@/app/component/ui/LiquidButton";

const sections = [
  {
    id: "hero",
    label: "Introduction",
    content: (
      <section className="flow-section ai-page-hero">
        <div className="flow-section-inner">
          <p className="flow-eyebrow">AI Enablement Training</p>
          <h1 className="flow-title">
            Engineering Internal AI Capabilities: Technical Upskilling for Enterprise
            Teams
          </h1>
          <p className="flow-description">
            Move beyond generic prompting. We deliver engineering-led enablement
            training that embeds custom LLM workflows, token-efficient schemas,
            and multi-agent orchestration directly into your daily operating
            practices.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <LiquidButton href="/contact" variant="primary">
              Request Custom Curriculum
              <ArrowRight size={16} strokeWidth={2} />
            </LiquidButton>
            <LiquidButton href="/ai-pages/page-2" variant="outline">
              Explore Transformation Engineering
            </LiquidButton>
          </div>
          <p className="ai-flow-trust-line">
            Designed and delivered by active AI systems engineers and enterprise
            architects.
          </p>
        </div>
      </section>
    ),
  },
  {
    id: "philosophy",
    label: "Philosophy",
    content: <EnablementPhilosophy />,
  },
  {
    id: "tracks",
    label: "Tracks",
    content: <TrainingTracks />,
  },
  {
    id: "architecture",
    label: "Architecture",
    content: <EnablementArchitecture />,
  },
  {
    id: "artifacts",
    label: "Artifacts",
    content: <EnablementArtifacts />,
  },
  {
    id: "cta",
    label: "Get Started",
    content: <EnablementCTA />,
  },
] as const;

export default function AiPage3SectionDeck() {
  return <AiPageSectionDeck sections={[...sections]} />;
}
