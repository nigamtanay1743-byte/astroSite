import { ArrowRight } from "lucide-react";
import LiquidButton from "@/app/component/ui/LiquidButton";

export default function EnablementCTA() {
  return (
    <section className="flow-section">
      <div className="flow-section-inner">
        <div className="ai-flow-card ai-flow-cta-card">
          <p className="flow-eyebrow">Call to Action</p>
          <h2 className="flow-title">Skills, not tools, dictate your ROI.</h2>
          <p className="flow-description">
            Stop waiting for your teams to figure out AI through ad-hoc
            experimentation. Bring us your operational stack, and we will
            engineer the capability blueprint to run it at scale.
          </p>
          <div className="mt-8 flex justify-center">
            <LiquidButton href="/contact" variant="primary">
              Book an AI Enablement Scoping Session
              <ArrowRight size={16} strokeWidth={2} />
            </LiquidButton>
          </div>
        </div>
      </div>
    </section>
  );
}
