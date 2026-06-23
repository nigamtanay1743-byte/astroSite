"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SectionHeader from "@/app/component/ui/SectionHeader";

const phases = [
  {
    id: "think",
    phase: "THINK",
    technicalFocus:
      "Evaluating technical debt, API surface area, and data sanitation before committing capital.",
  },
  {
    id: "align",
    phase: "ALIGN",
    technicalFocus:
      "Breaking data silos and pinning development sprints to explicit, measurable business metrics.",
  },
  {
    id: "execute",
    phase: "EXECUTE",
    technicalFocus:
      "Shipping fine-tuned models, secure RAG deployments, and real-time observability telemetry.",
  },
] as const;

export default function TransformationMethodology() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const selected = phases[active];

  return (
    <section className="flow-section">
      <div className="flow-section-inner">
        <SectionHeader
          variant="dark"
          label="Methodology"
          title="Think → Align → Execute"
          align="left"
        />

        <div
          className="ai-flow-cap-tabs"
          role="tablist"
          aria-label="Transformation methodology phases"
        >
          {phases.map((phase, index) => {
            const isActive = active === index;

            return (
              <motion.button
                key={phase.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="methodology-detail-panel"
                id={`methodology-tab-${phase.id}`}
                onClick={() => setActive(index)}
                className={`ai-flow-card ai-flow-cap-tab${isActive ? " is-active" : ""}`}
                whileHover={reduced ? undefined : { y: -4 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="ai-flow-label">Phase</p>
                <p className="ai-flow-card-title text-sm">{phase.phase}</p>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={selected.id}
            id="methodology-detail-panel"
            role="tabpanel"
            aria-labelledby={`methodology-tab-${selected.id}`}
            className="ai-flow-card mt-6 p-6 lg:p-8"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col gap-6 md:flex-row md:gap-8">
              <div className="md:flex-1 md:border-r md:border-white/10 md:pr-8">
                <p className="ai-flow-label">Phase</p>
                <h3 className="ai-flow-card-title text-lg">{selected.phase}</h3>
              </div>
              <div className="md:flex-[2]">
                <p className="ai-flow-label ai-flow-label--soft">Technical Focus</p>
                <p className="ai-flow-card-text">{selected.technicalFocus}</p>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
