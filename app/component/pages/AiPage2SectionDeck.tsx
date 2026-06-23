"use client";

import { ArrowRight } from "lucide-react";
import AiPageSectionDeck from "@/app/component/pages/AiPageSectionDeck";
import CoreTransformationServices from "@/app/component/pages/ai-page-2/CoreTransformationServices";
import TransformationBridge from "@/app/component/pages/ai-page-2/TransformationBridge";
import TransformationCTA from "@/app/component/pages/ai-page-2/TransformationCTA";
import TransformationDeliverables from "@/app/component/pages/ai-page-2/TransformationDeliverables";
import TransformationExecutionModel from "@/app/component/pages/ai-page-2/TransformationExecutionModel";
import TransformationMethodology from "@/app/component/pages/ai-page-2/TransformationMethodology";
import LiquidButton from "@/app/component/ui/LiquidButton";

const sections = [
  {
    id: "hero",
    label: "Introduction",
    content: (
      <section className="flow-section ai-page-hero">
        <div className="flow-section-inner">
          <p className="flow-eyebrow">AI Transformation Engineering</p>
          <h1 className="flow-title">Enterprise AI Transformation Engineering</h1>
          <p className="flow-description">
            Bridge the gap between AI strategy and production-scale execution. We
            re-engineer workflows and modernize operating models to deliver
            measurable, deterministic operational leverage.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <LiquidButton href="/contact" variant="primary">
              Initiate a Transformation Audit
              <ArrowRight size={16} strokeWidth={2} />
            </LiquidButton>
            <LiquidButton href="/ai-pages/page-1" variant="outline">
              View Engineering Capabilities
            </LiquidButton>
          </div>
          <p className="ai-flow-trust-line">
            Architecting structural AI integration across enterprise operations.
          </p>
        </div>
      </section>
    ),
  },
  {
    id: "bridge",
    label: "Bridge",
    content: <TransformationBridge />,
  },
  {
    id: "methodology",
    label: "Methodology",
    content: <TransformationMethodology />,
  },
  {
    id: "services",
    label: "Services",
    content: <CoreTransformationServices />,
  },
  {
    id: "execution",
    label: "Execution",
    content: <TransformationExecutionModel />,
  },
  {
    id: "deliverables",
    label: "Deliverables",
    content: <TransformationDeliverables />,
  },
  {
    id: "cta",
    label: "Get Started",
    content: <TransformationCTA />,
  },
] as const;

export default function AiPage2SectionDeck() {
  return <AiPageSectionDeck sections={[...sections]} />;
}
