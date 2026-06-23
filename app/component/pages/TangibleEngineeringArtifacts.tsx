import SectionHeader from "@/app/component/ui/SectionHeader";

const artifacts = [
  {
    id: "codebase",
    title: "Production Codebase",
    description:
      "Fully deployed, containerized frontend and backend code repositories.",
  },
  {
    id: "blueprints",
    title: "Infrastructure Blueprints",
    description:
      "System diagrams detailing foundation models, vector database configurations, and custom API layers.",
  },
  {
    id: "agent-flows",
    title: "Agent Logic Flows",
    description:
      "Documented state machines and security boundaries for autonomous operations.",
  },
  {
    id: "testing-reports",
    title: "Testing & Evaluation Reports",
    description:
      "Concrete data detailing system latency, hallucination rates, and vulnerability test results.",
  },
] as const;

export default function TangibleEngineeringArtifacts() {
  return (
    <section className="flow-section">
      <div className="flow-section-inner">
        <SectionHeader
          variant="dark"
          label="Deliverables"
          title="Tangible Engineering Artifacts"
          description="We prioritize clean handoffs. Every engagement concludes with fully documented IP ownership."
          align="left"
        />

        <div className="ai-flow-cards ai-flow-cards--2">
          {artifacts.map((artifact) => (
            <article key={artifact.id} className="ai-flow-card p-5 sm:p-6">
              <h3 className="ai-flow-card-title">{artifact.title}</h3>
              <p className="ai-flow-card-text">{artifact.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
