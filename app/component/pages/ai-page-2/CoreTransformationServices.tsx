"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SectionHeader from "@/app/component/ui/SectionHeader";

const services = [
  {
    id: "roadmap",
    service: "Roadmap & Process Redesign",
    businessOutcome: "Sequenced execution pathway with reduced cycle times.",
  },
  {
    id: "operating-model",
    service: "Operating Model & Governance",
    businessOutcome:
      "Self-sustaining capability to maintain and iterate models.",
  },
  {
    id: "portfolio",
    service: "Portfolio Management",
    businessOutcome:
      "Maximized ROI on engineering spend with systematic risk mitigation.",
  },
  {
    id: "pilot-scale",
    service: "Pilot-to-Scale Execution",
    businessOutcome:
      "Rapid rollout of production-ready AI without destabilizing live environments.",
  },
  {
    id: "adoption",
    service: "Adoption & Metrics",
    businessOutcome:
      "Full performance visibility and high internal velocity gains.",
  },
] as const;

export default function CoreTransformationServices() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const selected = services[active];

  return (
    <section className="flow-section">
      <div className="flow-section-inner">
        <SectionHeader
          variant="dark"
          label="Services"
          title="Core Transformation Services"
          align="left"
        />

        <div
          className="ai-flow-cap-tabs"
          role="tablist"
          aria-label="Transformation services"
        >
          {services.map((item, index) => {
            const isActive = active === index;

            return (
              <motion.button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="transformation-services-panel"
                id={`transformation-service-tab-${item.id}`}
                onClick={() => setActive(index)}
                className={`ai-flow-card ai-flow-cap-tab${isActive ? " is-active" : ""}`}
                whileHover={reduced ? undefined : { y: -4 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="ai-flow-label">Service</p>
                <p className="ai-flow-card-title text-sm">{item.service}</p>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={selected.id}
            id="transformation-services-panel"
            role="tabpanel"
            aria-labelledby={`transformation-service-tab-${selected.id}`}
            className="ai-flow-card mt-6 p-6 lg:p-8"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col gap-6 md:flex-row md:gap-8">
              <div className="md:flex-1 md:border-r md:border-white/10 md:pr-8">
                <p className="ai-flow-label">Service</p>
                <h3 className="ai-flow-card-title text-lg">{selected.service}</h3>
              </div>
              <div className="md:flex-[2]">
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
