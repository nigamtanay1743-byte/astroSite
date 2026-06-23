import SectionHeader from "@/app/component/ui/SectionHeader";

const phases = [
  {
    id: "discovery",
    title: "Discovery & Architecture",
    tagline: "Establishing the baseline.",
    description:
      "Scoping technical requirements, mapping data dependencies, selecting foundational models, and documenting system blueprints.",
  },
  {
    id: "prototyping",
    title: "Functional Prototyping",
    description:
      "Rapid deployment of a core baseline to validate model capability, prompt efficiency, and data retrieval accuracy.",
  },
  {
    id: "engineering",
    title: "Full-Stack Engineering",
    description:
      "Core code buildout across frontend interfaces, backend APIs, vector ingestion pipelines, and multi-agent state machines.",
  },
  {
    id: "integration",
    title: "Integration & Guardrails",
    tagline: "Security and connection.",
    description:
      "Connecting the AI layer securely to operational software, followed by rigorous red-teaming, latency optimization, and output sanitization.",
  },
  {
    id: "deployment",
    title: "Deployment & MLOps",
    description:
      "CI/CD pipeline rollout, containerized deployment (Docker/Kubernetes), and post-launch telemetry tuning.",
  },
] as const;

export default function EngineeringLifecycle() {
  return (
    <section className="flow-section">
      <div className="flow-section-inner">
        <SectionHeader
          variant="dark"
          label="Lifecycle"
          title="The Engineering Lifecycle"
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
                  <h3 className="ai-flow-card-title">
                    {phase.title}
                    {"tagline" in phase && phase.tagline ? (
                      <span className="ai-flow-card-text--muted font-normal">
                        {" "}
                        {phase.tagline}
                      </span>
                    ) : null}
                  </h3>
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
