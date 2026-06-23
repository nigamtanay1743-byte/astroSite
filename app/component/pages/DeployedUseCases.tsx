import SectionHeader from "@/app/component/ui/SectionHeader";

const useCases = [
  {
    id: "knowledge-copilots",
    title: "Internal Knowledge Copilots",
    description:
      "Secure RAG systems querying multi-format repositories of technical documentation or corporate policies.",
  },
  {
    id: "support-automation",
    title: "Customer Support Automation",
    description:
      "Multi-agent architectures resolving Tier 1 and Tier 2 tickets autonomously via backend API actions.",
  },
  {
    id: "document-intelligence",
    title: "Document Intelligence Pipelines",
    description:
      "Ingestion engines that extract, structure, and classify complex data from unstructured PDFs and imagery.",
  },
  {
    id: "saas-mvps",
    title: "AI-Native SaaS MVPs",
    description:
      "End-to-end development of specialized, vertical AI tools ready for market launch.",
  },
] as const;

export default function DeployedUseCases() {
  return (
    <section className="flow-section">
      <div className="flow-section-inner">
        <SectionHeader
          variant="dark"
          label="Use Cases"
          title="Deployed Use Cases"
          align="left"
        />

        <div className="ai-flow-cards ai-flow-cards--2">
          {useCases.map((useCase) => (
            <article key={useCase.id} className="ai-flow-card p-5 sm:p-6">
              <h3 className="ai-flow-card-title">{useCase.title}</h3>
              <p className="ai-flow-card-text">{useCase.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
