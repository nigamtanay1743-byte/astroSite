"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SectionHeader from "@/app/component/ui/SectionHeader";

const capabilities = [
  {
    id: "custom-ai",
    capability: "Custom AI & Product Dev",
    technicalFocus:
      "Full-stack engineering of scalable applications with an AI computational core.",
    businessOutcome:
      "Deploy market-ready, defensible AI tools without technical debt.",
  },
  {
    id: "agents-copilots",
    capability: "AI Agents & Copilots",
    technicalFocus:
      "Stateful agent orchestration using internal APIs for autonomous execution.",
    businessOutcome:
      "Safely augment human bandwidth with context-aware workflows.",
  },
  {
    id: "building-systems",
    capability: "Building Systems",
    technicalFocus:
      "We architect scalable infrastructure utilizing vector databases, hybrid search, and semantic re-ranking to strictly ground language models in your proprietary data.",
    businessOutcome:
      "This deterministic approach delivers highly accurate, auditable applications that eliminate AI hallucination, protect your intellectual property, and drive reliable operational efficiency.",
  },
  {
    id: "workflow-automation",
    capability: "Workflow Automation",
    technicalFocus:
      "Replacing static RPA with dynamic, LLM-driven decision trees.",
    businessOutcome: "Unblock operational bottlenecks intelligently.",
  },
  {
    id: "mlops-security",
    capability: "MLOps & Security",
    technicalFocus:
      "Containerization, adversarial testing, PII redaction, and real-time telemetry.",
    businessOutcome:
      "Enterprise-grade security and total visibility over production workloads.",
  },
] as const;

export default function CoreEngineeringCapabilities() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const selected = capabilities[active];

  return (
    <section className="flow-section">
      <div className="flow-section-inner">
        <SectionHeader
          variant="dark"
          label="Capabilities"
          title="Core Engineering Capabilities"
          description="We operate at the intersection of traditional software architecture and modern machine learning—engineering robust systems built for scale, low latency, and deterministic execution."
          align="left"
        />

        <div
          className="ai-flow-cap-tabs"
          role="tablist"
          aria-label="Engineering capabilities"
        >
          {capabilities.map((cap, index) => {
            const isActive = active === index;

            return (
              <motion.button
                key={cap.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="capability-detail-panel"
                id={`capability-tab-${cap.id}`}
                onClick={() => setActive(index)}
                className={`ai-flow-card ai-flow-cap-tab${isActive ? " is-active" : ""}`}
                whileHover={reduced ? undefined : { y: -4 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="ai-flow-label">Capability</p>
                <p className="ai-flow-card-title text-sm">{cap.capability}</p>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={selected.id}
            id="capability-detail-panel"
            role="tabpanel"
            aria-labelledby={`capability-tab-${selected.id}`}
            className="ai-flow-card mt-6 p-6 lg:p-8"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ai-flow-detail-cols">
              <div>
                <p className="ai-flow-label">Capability</p>
                <h3 className="ai-flow-card-title text-lg">{selected.capability}</h3>
              </div>

              <div>
                <p className="ai-flow-label ai-flow-label--soft">Technical Focus</p>
                <p className="ai-flow-card-text">{selected.technicalFocus}</p>
              </div>

              <div>
                <p className="ai-flow-label ai-flow-label--soft">Business Outcome</p>
                <p className="ai-flow-card-text">{selected.businessOutcome}</p>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
