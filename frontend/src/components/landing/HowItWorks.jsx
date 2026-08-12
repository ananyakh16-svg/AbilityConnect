import "./HowItWorks.css";
import {
  UserPlus,
  Search,
  CalendarCheck,
  HeartHandshake,
} from "lucide-react";

function HowItWorks() {
  const steps = [
    {
      icon: <UserPlus size={32} />,
      number: "01",
      title: "Create an Account",
      desc: "Sign up in a few simple steps and complete your profile.",
    },
    {
      icon: <Search size={32} />,
      number: "02",
      title: "Find Support",
      desc: "Search verified caregivers, therapists and specialists near you.",
    },
    {
      icon: <CalendarCheck size={32} />,
      number: "03",
      title: "Book a Session",
      desc: "Choose a convenient time and confirm your appointment instantly.",
    },
    {
      icon: <HeartHandshake size={32} />,
      number: "04",
      title: "Receive Care",
      desc: "Connect with professionals and receive personalized support.",
    },
  ];

  return (
    <section className="how-section" id="how-it-works">

      <div className="how-heading">
        <span>HOW IT WORKS</span>

        <h2>
          Getting Started is
          <br />
          Simple & Fast
        </h2>

        <p>
          Four simple steps to connect with trusted professionals and receive
          the support you need.
        </p>
      </div>

      <div className="timeline">

        {steps.map((step, index) => (
          <div className="step-card" key={index}>

            <div className="step-circle">
              {step.icon}
            </div>

            <div className="step-number">
              {step.number}
            </div>

            <h3>{step.title}</h3>

            <p>{step.desc}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default HowItWorks;