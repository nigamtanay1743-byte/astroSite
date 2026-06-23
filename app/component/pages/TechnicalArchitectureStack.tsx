import SectionHeader from "@/app/component/ui/SectionHeader";

const layers = [
  {
    id: "frontend",
    title: "Frontend Layer",
    description:
      "Next.js/React interfaces optimized for streaming text and stateful chat memory.",
  },
  {
    id: "backend",
    title: "Backend & API Layer",
    description:
      "Scalable Python (FastAPI) or Node.js microservices handling routing, rate limiting, and business logic.",
  },
  {
    id: "orchestration",
    title: "Orchestration & Retrieval",
    description:
      "Frameworks (LangChain/LlamaIndex) paired with high-performance vector storage (Pinecone, Qdrant) for semantic routing and tool execution.",
  },
  {
    id: "security",
    title: "Security & Observability",
    description:
      "Role-Based Access Control (RBAC), prompt injection defenses, and real-time telemetry (LangSmith, Datadog) for tracking token economics and latency.",
  },
] as const;

export default function TechnicalArchitectureStack() {
  return (
    <section className="flow-section">
      <div className="flow-section-inner">
        <SectionHeader
          variant="dark"
          label="Architecture"
          title="Technical Architecture Stack"
          description="We utilize a decoupled, modular architecture to prevent vendor lock-in, enforce strict data boundaries, and allow for rapid model swapping."
          align="left"
        />

        <div className="relative max-w-4xl">
          <div className="ai-flow-step-rail hidden sm:block" aria-hidden />

          <div className="flex flex-col gap-4">
            {layers.map((layer, index) => (
              <div key={layer.id} className="relative flex gap-4 sm:gap-6">
                <div className="ai-flow-step-num" aria-hidden>
                  {index + 1}
                </div>

                <article className="ai-flow-card flex-1 p-5 sm:p-6">
                  <p className="ai-flow-label sm:hidden">Layer {index + 1}</p>
                  <h3 className="ai-flow-card-title">{layer.title}</h3>
                  <p className="ai-flow-card-text">{layer.description}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
