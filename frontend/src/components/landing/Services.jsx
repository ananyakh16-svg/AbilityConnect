import "./Services.css";
import {
  HeartPulse,
  UserRound,
  Brain,
  Speech,
  House,
  Accessibility,
  ArrowRight,
  GraduationCap,
} from "lucide-react";

function Services() {
  const services = [
    {
      icon: <HeartPulse size={32} />,
      title: "Physiotherapy",
      desc: "Book certified physiotherapists for rehabilitation and mobility support.",
      color: "blue",
    },
    {
      icon: <UserRound size={32} />,
      title: "Professional Caregivers",
      desc: "Find experienced caregivers for home and personal assistance.",
      color: "green",
    },
    {
      icon: <Brain size={32} />,
      title: "Counselling",
      desc: "Connect with mental health professionals for emotional wellbeing.",
      color: "purple",
    },
    {
      icon: <Speech size={32} />,
      title: "Speech Therapy",
      desc: "Improve communication skills through personalized therapy sessions.",
      color: "orange",
    },
    {
      icon: <House size={32} />,
      title: "Home Nursing",
      desc: "Receive quality nursing care and medical assistance at home.",
      color: "cyan",
    },
    {
      icon: <GraduationCap size={32} />,
      title: "Special Education",
      desc: "Access expert educators for personalized learning support.",
      color: "pink",
    },
    {
      icon: <Accessibility size={32} />,
      title: "Assistive Support",
      desc: "Explore accessibility solutions and assistive services.",
      color: "indigo",
    },
    {
      icon: <HeartPulse size={32} />,
      title: "Occupational Therapy",
      desc: "Enhance everyday skills for greater independence.",
      color: "red",
    },
  ];

  return (
    <section className="services-section" id="services">

      <div className="services-heading">

        <span>OUR SERVICES</span>

        <h2>
          Support Designed Around
          <br />
          Every Individual
        </h2>

        <p>
          AbilityConnect brings together trusted professionals,
          caregivers and accessibility services in one platform.
        </p>

      </div>

      <div className="services-grid">

        {services.map((service, index) => (

          <div className="service-card" key={index}>

            <div className={`service-icon ${service.color}`}>
              {service.icon}
            </div>

            <h3>{service.title}</h3>

            <p>{service.desc}</p>

            <button>
              Learn More
              <ArrowRight size={18} />
            </button>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Services;