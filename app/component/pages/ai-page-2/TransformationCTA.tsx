import { ArrowRight } from "lucide-react";
import LiquidButton from "@/app/component/ui/LiquidButton";

export default function TransformationCTA() {
  return (
    <section className="flow-section">
      <div className="flow-section-inner">
        <div className="ai-flow-card ai-flow-cta-card">
          <p className="flow-eyebrow">Call to Action</p>
          <h2 className="flow-title">
            Transformation is an execution problem.
          </h2>
          <p className="flow-description">
            Bring us your legacy operational friction, and we will build the
            framework to modernize it.
          </p>
          <div className="mt-8 flex justify-center">
            <LiquidButton href="/contact" variant="primary">
              Initiate Your Transformation Audit
              <ArrowRight size={16} strokeWidth={2} />
            </LiquidButton>
          </div>
        </div>
      </div>
    </section>
  );
}
