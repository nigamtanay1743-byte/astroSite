"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SectionHeader from "@/app/component/ui/SectionHeader";

const tracks = [
  {
    id: "leadership",
    track: "Leadership & Strategy",
    audience: "C-Suite, VP of Engineering, Directors",
    focus:
      "Compute cost modeling, build-vs-buy analysis, vendor lock-in mitigation, and systemic risk frameworks.",
    outcome: "Formulated AI investment thesis and definitive ROI forecasting.",
  },
  {
    id: "engineering",
    track: "Engineering & Product Development",
    audience: "Software Engineers, Product Managers, Data Teams",
    focus:
      "Managing API latencies, advanced developer toolchains (GitHub Copilot, Cursor), and automated background processing pipelines.",
    outcome:
      "Measurable reduction in code cycle time and accelerated feature delivery.",
  },
  {
    id: "business",
    track: "Business & Operations",
    audience: "Sales, Marketing, Project Management, Finance",
    focus:
      "Context-aware RAG pipelines, semantic extraction for RFPs, and secure document synthesis.",
    outcome:
      "Automated progress reporting and immediate execution of routine data analysis with zero data leakage.",
  },
] as const;

export default function TrainingTracks() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const selected = tracks[active];

  return (
    <section className="flow-section">
      <div className="flow-section-inner">
        <SectionHeader
          variant="dark"
          label="Tracks"
          title="Targeted Training Tracks"
          description="We engineer customized workshop formats—from leadership briefings to functional bootcamps—tailored to the technical baseline of your teams."
          align="left"
        />

        <div
          className="ai-flow-cap-tabs"
          role="tablist"
          aria-label="Training tracks"
        >
          {tracks.map((item, index) => {
            const isActive = active === index;

            return (
              <motion.button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="training-tracks-panel"
                id={`training-track-tab-${item.id}`}
                onClick={() => setActive(index)}
                className={`ai-flow-card ai-flow-cap-tab${isActive ? " is-active" : ""}`}
                whileHover={reduced ? undefined : { y: -4 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="ai-flow-label">Track</p>
                <p className="ai-flow-card-title text-sm">{item.track}</p>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={selected.id}
            id="training-tracks-panel"
            role="tabpanel"
            aria-labelledby={`training-track-tab-${selected.id}`}
            className="ai-flow-card mt-6 p-6 lg:p-8"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ai-flow-detail-cols">
              <div>
                <p className="ai-flow-label">Track</p>
                <h3 className="ai-flow-card-title text-lg">{selected.track}</h3>
                <p className="ai-flow-label ai-flow-label--soft mt-4">Audience</p>
                <p className="ai-flow-card-text">{selected.audience}</p>
              </div>

              <div>
                <p className="ai-flow-label ai-flow-label--soft">Focus</p>
                <p className="ai-flow-card-text">{selected.focus}</p>
              </div>

              <div>
                <p className="ai-flow-label ai-flow-label--soft">Outcome</p>
                <p className="ai-flow-card-text">{selected.outcome}</p>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
