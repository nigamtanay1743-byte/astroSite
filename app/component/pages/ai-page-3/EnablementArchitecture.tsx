import SectionHeader from "@/app/component/ui/SectionHeader";

const phases = [
  {
    id: "audit",
    title: "Technical Baseline Audit",
    description:
      "Evaluating current workflow dependencies, active technology stacks, and digital literacy.",
  },
  {
    id: "mapping",
    title: "Function-Specific Mapping",
    description:
      "Deconstructing daily operations to pinpoint high-friction nodes perfectly suited for model assistance or agentic automation.",
  },
  {
    id: "sandbox",
    title: "Sandbox Execution",
    description:
      "Running code-adjacent training sessions focused strictly on programmatic prompting styles, chain-of-thought pathways, and native software utilization.",
  },
  {
    id: "telemetry",
    title: "Telemetry & Measurement",
    description:
      "Analyzing workflow duration changes to audit actual capital saved and throughput generated.",
  },
] as const;

export default function EnablementArchitecture() {
  return (
    <section className="flow-section">
      <div className="flow-section-inner">
        <SectionHeader
          variant="dark"
          label="Architecture"
          title="The Enablement Architecture"
          description="Our structured journey moves teams from theoretical frameworks to active sandbox execution environments using your actual enterprise data schemas."
          align="left"
        />

        <div className="relative max-w-4xl">
          <div className="ai-flow-step-rail hidden sm:block" aria-hidden />

          <div className="flex flex-col gap-4">
            {phases.map((phase, index) => (
              <div key={phase.id} className="relative flex gap-4 sm:gap-6">
                <div className="ai-flow-step-num" aria-hidden>
                  {index + 1}
                </div>

                <article className="ai-flow-card flex-1 p-5 sm:p-6">
                  <p className="ai-flow-label sm:hidden">Phase {index + 1}</p>
                  <h3 className="ai-flow-card-title">{phase.title}</h3>
                  <p className="ai-flow-card-text">{phase.description}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
