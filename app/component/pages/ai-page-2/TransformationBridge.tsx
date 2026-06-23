import SectionHeader from "@/app/component/ui/SectionHeader";

const pillars = [
  {
    id: "process-redesign",
    title: "Process Redesign",
    description:
      "Replacing manual paradigms with LLM-driven decision layers and automated checkpoints.",
  },
  {
    id: "operating-model",
    title: "Operating Model Setup",
    description:
      "Defining MLOps workflows, talent requirements, and governance to sustain AI infrastructure.",
  },
  {
    id: "pilot-scale",
    title: "Pilot-to-Scale Delivery",
    description:
      "Migrating validation scripts out of sandboxes into production cloud environments.",
  },
  {
    id: "measurement",
    title: "Measurement",
    description:
      "Benchmarking performance against token spend, latency, and operational KPIs.",
  },
] as const;

export default function TransformationBridge() {
  return (
    <section className="flow-section">
      <div className="flow-section-inner">
        <SectionHeader
          variant="dark"
          label="Approach"
          title="The Bridge Between Vision and Production"
          description="AI transformation is a systems engineering challenge. We don't just advise; we restructure your data layers, workflows, and infrastructure to support continuous, scalable AI utility."
          align="left"
        />

        <div className="ai-flow-cards ai-flow-cards--2">
          {pillars.map((pillar) => (
            <article key={pillar.id} className="ai-flow-card p-5 sm:p-6">
              <h3 className="ai-flow-card-title">{pillar.title}</h3>
              <p className="ai-flow-card-text">{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
