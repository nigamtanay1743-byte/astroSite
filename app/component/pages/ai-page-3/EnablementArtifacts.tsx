import SectionHeader from "@/app/component/ui/SectionHeader";

const artifacts = [
  {
    id: "workflow-templates",
    title: "Function-Specific AI Workflow Templates",
    description:
      "Step-by-step schematics for injecting AI logic into your exact enterprise software suite.",
  },
  {
    id: "prompt-libraries",
    title: "Production-Ready Prompt Libraries",
    description:
      "Centrally managed repositories optimized for low token overhead and high determinism.",
  },
  {
    id: "adoption-playbook",
    title: "Enterprise AI Adoption Playbook",
    description:
      "An operational guide defining standard tool usage patterns and pipeline management.",
  },
  {
    id: "productivity-framework",
    title: "Productivity Measurement Framework",
    description:
      "Auditable tracking models deployed to verify output quality gains and cycle-time decreases.",
  },
] as const;

export default function EnablementArtifacts() {
  return (
    <section className="flow-section">
      <div className="flow-section-inner">
        <SectionHeader
          variant="dark"
          label="Deliverables"
          title="Tangible Capability Artifacts"
          description="We don't just leave you with slide decks. Every enablement sprint generates production-ready engineering assets:"
          align="left"
        />

        <div className="ai-flow-cards ai-flow-cards--2">
          {artifacts.map((item) => (
            <article key={item.id} className="ai-flow-card p-5 sm:p-6">
              <h3 className="ai-flow-card-title">{item.title}</h3>
              <p className="ai-flow-card-text">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
