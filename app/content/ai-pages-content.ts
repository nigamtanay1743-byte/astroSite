export const navAiPages = [
  { label: "Page 1", href: "/ai-pages/page-1" },
  { label: "Page 2", href: "/ai-pages/page-2" },
  { label: "Page 3", href: "/ai-pages/page-3" },
  { label: "Page 4", href: "/ai-pages/page-4" },
] as const;

export type AiPageSlug = "page-1" | "page-2" | "page-3" | "page-4";

export interface AiPageContent {
  slug: AiPageSlug;
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  features: {
    label: string;
    title: string;
    description: string;
    items: readonly { title: string; description: string }[];
  };
  highlights: readonly { value: string; label: string }[];
  focus: {
    title: string;
    description: string;
    points: readonly string[];
  };
}

export const aiPages: Record<AiPageSlug, AiPageContent> = {
  "page-1": {
    slug: "page-1",
    hero: {
      eyebrow: "AI Engineering and Development",
      title: "Production-Grade AI Engineering & Full-Stack Development",
      description:
        "Transition from isolated prototype scripts to resilient, scalable AI infrastructure. We architect, build, and deploy custom LLM applications, multi-agent workflows, and secure RAG pipelines integrated directly into your enterprise stack.",
      primaryCta: "Schedule a Technical Scoping Call",
      secondaryCta: "View Consulting & Advisory",
    },
    features: {
      label: "Capabilities",
      title: "From single agents to multi-step systems",
      description:
        "Composable agent architectures that scale from pilot to production without rewriting your stack.",
      items: [
        {
          title: "Task decomposition",
          description:
            "Agents break complex goals into verifiable steps with human-in-the-loop checkpoints.",
        },
        {
          title: "Tool integration",
          description:
            "Connect CRMs, databases, APIs, and internal services through a unified orchestration layer.",
        },
        {
          title: "Memory & context",
          description:
            "Session and long-term memory so agents retain context across conversations and workflows.",
        },
        {
          title: "Observability",
          description:
            "Trace every decision, token, and action with dashboards built for engineering and ops teams.",
        },
      ],
    },
    highlights: [
      { value: "10×", label: "Faster workflow automation" },
      { value: "99.2%", label: "Task completion accuracy" },
      { value: "<2wk", label: "Pilot to production" },
    ],
    focus: {
      title: "Built for operators, not just demos",
      description:
        "Astrenox agent systems are engineered for reliability—retries, fallbacks, and audit trails included.",
      points: [
        "LangGraph and CrewAI patterns composed into governable platforms",
        "Role-based access and action approval gates",
        "Cost controls with model routing and caching",
        "Handoff playbooks for your internal teams",
      ],
    },
  },
  "page-2": {
    slug: "page-2",
    hero: {
      eyebrow: "AI Transformation Engineering",
      title: "Enterprise AI Transformation Engineering",
      description:
        "Bridge the gap between AI strategy and production-scale execution. We re-engineer workflows and modernize operating models to deliver measurable, deterministic operational leverage.",
      primaryCta: "Initiate a Transformation Audit",
      secondaryCta: "View Engineering Capabilities",
    },
    features: {
      label: "Architecture",
      title: "Knowledge systems that don't hallucinate",
      description:
        "Production RAG pipelines with freshness guarantees and enterprise-grade access controls.",
      items: [
        {
          title: "Live data sync",
          description:
            "Connect Drive, Notion, Confluence, Salesforce, and 30+ sources with incremental indexing.",
        },
        {
          title: "Permission-aware retrieval",
          description:
            "Users only see answers sourced from documents they're authorized to access.",
        },
        {
          title: "Hybrid search",
          description:
            "Combine semantic and keyword retrieval for precision on technical and legal content.",
        },
        {
          title: "Citation & provenance",
          description:
            "Every response links back to source passages for trust and compliance review.",
        },
      ],
    },
    highlights: [
      { value: "30+", label: "Data source connectors" },
      { value: "40%", label: "Support ticket deflection" },
      { value: "Real-time", label: "Index freshness" },
    ],
    focus: {
      title: "RAG that survives production traffic",
      description:
        "We design for latency, cost, and accuracy trade-offs—not just benchmark scores on static datasets.",
      points: [
        "Chunking and embedding strategies tuned per domain",
        "Evaluation harnesses with golden Q&A sets",
        "Re-ranking and confidence scoring on every answer",
        "Continuous monitoring for drift and stale content",
      ],
    },
  },
  "page-3": {
    slug: "page-3",
    hero: {
      eyebrow: "AI Enablement Training",
      title:
        "Engineering Internal AI Capabilities: Technical Upskilling for Enterprise Teams",
      description:
        "Move beyond generic prompting. We deliver engineering-led enablement training that embeds custom LLM workflows, token-efficient schemas, and multi-agent orchestration directly into your daily operating practices.",
      primaryCta: "Request Custom Curriculum",
      secondaryCta: "Explore Transformation Engineering",
    },
    features: {
      label: "Controls",
      title: "Enterprise-grade AI governance",
      description:
        "Security and compliance patterns that satisfy legal, IT, and engineering stakeholders.",
      items: [
        {
          title: "Access & identity",
          description:
            "SSO, RBAC, and scoped API keys integrated with your existing identity provider.",
        },
        {
          title: "Audit trails",
          description:
            "Immutable logs of prompts, responses, tool calls, and data access for compliance review.",
        },
        {
          title: "PII & data residency",
          description:
            "Redaction pipelines, regional deployment options, and data retention policies.",
        },
        {
          title: "Policy enforcement",
          description:
            "Content filters, output validators, and approval workflows before actions execute.",
        },
      ],
    },
    highlights: [
      { value: "SOC 2", label: "Ready foundations" },
      { value: "100%", label: "Action traceability" },
      { value: "Zero", label: "Shadow AI tolerance" },
    ],
    focus: {
      title: "Governance without slowing delivery",
      description:
        "Security embedded in the platform—not bolted on after launch.",
      points: [
        "Secure enclaves for sensitive model workloads",
        "Vendor-agnostic model routing with policy gates",
        "Automated compliance reporting dashboards",
        "Incident response playbooks for AI systems",
      ],
    },
  },
  "page-4": {
    slug: "page-4",
    hero: {
      eyebrow: "AI Pages · 04",
      title: "Model strategy and intelligent routing",
      description:
        "The right model for every task—OpenAI, Anthropic, Google, Meta, and open-source—routed by cost, latency, and capability.",
      primaryCta: "Model assessment",
      secondaryCta: "Explore services",
    },
    features: {
      label: "Strategy",
      title: "Vendor-agnostic model orchestration",
      description:
        "Avoid lock-in with a routing layer that optimizes for outcomes, not provider marketing.",
      items: [
        {
          title: "Capability routing",
          description:
            "Route reasoning, coding, vision, and summarization tasks to the best-fit model automatically.",
        },
        {
          title: "Cost optimization",
          description:
            "Cascade from premium to efficient models based on complexity and confidence thresholds.",
        },
        {
          title: "Fine-tuning & adapters",
          description:
            "Domain-specific models trained on your data without sacrificing update flexibility.",
        },
        {
          title: "Fallback & resilience",
          description:
            "Automatic failover across providers when rate limits or outages occur.",
        },
      ],
    },
    highlights: [
      { value: "5+", label: "Provider ecosystems" },
      { value: "35%", label: "Average cost reduction" },
      { value: "24/7", label: "Routing uptime" },
    ],
    focus: {
      title: "Models are commodities—systems are the moat",
      description:
        "Astrenox helps you build the orchestration layer that outlasts any single model release cycle.",
      points: [
        "Benchmarking across providers on your real workloads",
        "A/B testing frameworks for model upgrades",
        "Token budgets and spend alerts per team",
        "Roadmap alignment with provider release cycles",
      ],
    },
  },
};

export function getAiPage(slug: string): AiPageContent | undefined {
  if (slug in aiPages) {
    return aiPages[slug as AiPageSlug];
  }
  return undefined;
}
