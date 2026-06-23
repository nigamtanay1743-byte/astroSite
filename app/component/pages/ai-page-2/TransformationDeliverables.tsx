import SectionHeader from "@/app/component/ui/SectionHeader";

const deliverables = [
  {
    id: "blueprint",
    title: "Transformation Blueprint",
    description: "Master strategy and technical documentation.",
  },
  {
    id: "matrix",
    title: "Prioritization Matrix",
    description: "Scored backlog of initiatives mapped to impact metrics.",
  },
  {
    id: "operating-specs",
    title: "Operating Model Specs",
    description: "Defined MLOps loops and required skill profiles.",
  },
  {
    id: "dashboards",
    title: "Performance Dashboards",
    description:
      "Schematics for tracking latency, accuracy, and token spend.",
  },
  {
    id: "value-tracker",
    title: "Value Tracker",
    description:
      "Financial framework mapping compute costs against operational leverage.",
  },
] as const;

export default function TransformationDeliverables() {
  return (
    <section className="flow-section">
      <div className="flow-section-inner">
        <SectionHeader
          variant="dark"
          label="Deliverables"
          title="Tangible Deliverables"
          align="left"
        />

        <div className="ai-flow-cards ai-flow-cards--2">
          {deliverables.map((item) => (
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
