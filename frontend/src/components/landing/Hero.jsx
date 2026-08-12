import "./Hero.css";
import heroImage from "../../assets/hero.svg";
import { FaArrowRight, FaPlayCircle } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <span className="hero-badge">
          ♿ Accessibility First Platform
        </span>

        <h1>
          Empowering Every Ability,
          <span> Connecting Every Possibility.</span>
        </h1>

        <p>
          AbilityConnect helps differently-abled individuals connect with
          trusted caregivers, therapists, trainers and support services —
          all in one secure platform.
        </p>

        <div className="hero-buttons">

          <button className="primary-btn">
            Get Started
            <FaArrowRight />
          </button>

          <button className="secondary-btn">
            <FaPlayCircle />
            Learn More
          </button>

        </div>

      </div>

      <div className="hero-right">

        <img
          src={heroImage}
          alt="AbilityConnect"
          className="hero-image"
        />

      </div>

    </section>
  );
}

export default Hero;