import "./CTA.css";
import { ArrowRight } from "lucide-react";

function CTA() {
  return (
    <section className="cta-section">

      <div className="cta-content">

        <span>READY TO GET STARTED?</span>

        <h2>
          Empowering Every Ability,
          <br />
          One Connection at a Time.
        </h2>

        <p>
          Join AbilityConnect today and discover trusted professionals,
          caregivers and accessibility services designed for everyone.
        </p>

        <div className="cta-buttons">

          <button className="cta-primary">
            Create Free Account
            <ArrowRight size={18}/>
          </button>

          <button className="cta-secondary">
            Explore Services
          </button>

        </div>

      </div>

    </section>
  );
}

export default CTA;