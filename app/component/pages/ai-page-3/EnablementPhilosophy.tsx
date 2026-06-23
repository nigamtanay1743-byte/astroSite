import SectionHeader from "@/app/component/ui/SectionHeader";

const pillars = [
  {
    id: "architectural-grounding",
    title: "Architectural Grounding",
    description:
      "Standardizing knowledge on context windows, deterministic vs. probabilistic outputs, and vector embeddings.",
  },
  {
    id: "workflow-integration",
    title: "Workflow Integration",
    description:
      "Moving teams from basic chat interfaces to building API-driven logic, deploying code copilots, and utilizing multi-agent orchestration.",
  },
  {
    id: "responsible-ai",
    title: "Responsible AI Guardrails",
    description:
      "Hardcoding intellectual property protection, PII sanitization, and zero-retention data policies into standard operating procedures.",
  },
] as const;

export default function EnablementPhilosophy() {
  return (
    <section className="flow-section">
      <div className="flow-section-inner">
        <SectionHeader
          variant="dark"
          label="Philosophy"
          title="Operationalizing Capability Over Tool Familiarity"
          description="Most corporate AI training fails because it treats AI as software to be learned, rather than a systemic capability to be integrated. At Astrenox, we translate machine learning paradigms into deterministic, functional execution patterns for your workforce. We focus strictly on:"
          align="left"
        />

        <div className="flex flex-col gap-4">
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
