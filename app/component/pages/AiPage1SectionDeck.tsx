"use client";

import { ArrowRight } from "lucide-react";
import AiEngineeringCTA from "@/app/component/pages/AiEngineeringCTA";
import AiPageSectionDeck from "@/app/component/pages/AiPageSectionDeck";
import CoreEngineeringCapabilities from "@/app/component/pages/CoreEngineeringCapabilities";
import DeployedUseCases from "@/app/component/pages/DeployedUseCases";
import EngineeringLifecycle from "@/app/component/pages/EngineeringLifecycle";
import TangibleEngineeringArtifacts from "@/app/component/pages/TangibleEngineeringArtifacts";
import TechnicalArchitectureStack from "@/app/component/pages/TechnicalArchitectureStack";
import LiquidButton from "@/app/component/ui/LiquidButton";

const sections = [
  {
    id: "hero",
    label: "Introduction",
    content: (
      <section className="flow-section ai-page-hero">
        <div className="flow-section-inner">
          <p className="flow-eyebrow">AI Engineering and Development</p>
          <h1 className="flow-title">
            Production-Grade AI Engineering & Full-Stack Development
          </h1>
          <p className="flow-description">
            Transition from isolated prototype scripts to resilient, scalable AI
            infrastructure. We architect, build, and deploy custom LLM applications,
            multi-agent workflows, and secure RAG pipelines integrated directly into
            your enterprise stack.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <LiquidButton href="/contact" variant="primary">
              Schedule a Technical Scoping Call
              <ArrowRight size={16} strokeWidth={2} />
            </LiquidButton>
            <LiquidButton href="/services/ai-transformation" variant="outline">
              View Consulting & Advisory
            </LiquidButton>
          </div>
          <p className="ai-flow-trust-line">
            Engineering deterministic, scalable AI systems for complex enterprise
            environments.
          </p>
        </div>
      </section>
    ),
  },
  {
    id: "capabilities",
    label: "Capabilities",
    content: <CoreEngineeringCapabilities />,
  },
  {
    id: "architecture",
    label: "Architecture",
    content: <TechnicalArchitectureStack />,
  },
  {
    id: "lifecycle",
    label: "Lifecycle",
    content: <EngineeringLifecycle />,
  },
  {
    id: "use-cases",
    label: "Use Cases",
    content: <DeployedUseCases />,
  },
  {
    id: "artifacts",
    label: "Artifacts",
    content: <TangibleEngineeringArtifacts />,
  },
  {
    id: "cta",
    label: "Get Started",
    content: <AiEngineeringCTA />,
  },
] as const;

export default function AiPage1SectionDeck() {
  return <AiPageSectionDeck sections={[...sections]} />;
}
