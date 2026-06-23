import SectionHeader from "@/app/component/ui/SectionHeader";

const steps = [
  {
    id: "diagnose",
    title: "Diagnose",
    description:
      "Audit data schemas and workflow logic to establish a technical baseline.",
  },
  {
    id: "prioritize",
    title: "Prioritize",
    description:
      "Rank initiatives by high-leverage impact versus architectural complexity.",
  },
  {
    id: "govern",
    title: "Govern",
    description:
      "Implement compliance gates and cross-functional review protocols.",
  },
  {
    id: "pilot",
    title: "Pilot",
    description:
      "Build minimal viable systems locked to strict baseline performance indicators.",
  },
  {
    id: "scale",
    title: "Scale",
    description:
      "Migrate validated pilots into cross-departmental production environments.",
  },
  {
    id: "refine",
    title: "Refine",
    description:
      "Execute continuous optimization based on production logs and feedback loops.",
  },
] as const;

export default function TransformationExecutionModel() {
  return (
    <section className="flow-section">
      <div className="flow-section-inner">
        <SectionHeader
          variant="dark"
          label="Execution"
          title="Execution Model"
          align="left"
        />

        <div className="relative max-w-4xl">
          <div className="ai-flow-step-rail hidden sm:block" aria-hidden />

          <div className="flex flex-col gap-4">
            {steps.map((step, index) => (
              <div key={step.id} className="relative flex gap-4 sm:gap-6">
                <div className="ai-flow-step-num" aria-hidden>
                  {index + 1}
                </div>

                <article className="ai-flow-card flex-1 p-5 sm:p-6">
                  <p className="ai-flow-label sm:hidden">Step {index + 1}</p>
                  <h3 className="ai-flow-card-title">{step.title}</h3>
                  <p className="ai-flow-card-text">{step.description}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
