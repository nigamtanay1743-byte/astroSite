import { ArrowRight } from "lucide-react";
import LiquidButton from "@/app/component/ui/LiquidButton";

export default function AiEngineeringCTA() {
  return (
    <section className="flow-section">
      <div className="flow-section-inner">
        <div className="ai-flow-card ai-flow-cta-card">
          <p className="flow-eyebrow">Call to Action</p>
          <h2 className="flow-title">Stop prototyping and start deploying.</h2>
          <p className="flow-description">
            Whether you need a secure internal RAG pipeline, an autonomous agent
            workflow, or a full-stack AI-native product, our engineering team is
            ready to execute.
          </p>
          <div className="mt-8 flex justify-center">
            <LiquidButton href="/contact" variant="primary">
              Scope Your AI Engineering Build
              <ArrowRight size={16} strokeWidth={2} />
            </LiquidButton>
          </div>
        </div>
      </div>
    </section>
  );
}
