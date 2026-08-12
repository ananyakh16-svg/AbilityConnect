import "./Features.css";
import {
  ShieldCheck,
  CalendarCheck,
  Users,
  Accessibility,
  HeartHandshake,
  Bell,
} from "lucide-react";

function Features() {
  const features = [
    {
      icon: <ShieldCheck size={30} />,
      title: "Verified Professionals",
      desc: "Connect with trusted caregivers, therapists and specialists verified by our platform.",
      color: "blue",
    },
    {
      icon: <CalendarCheck size={30} />,
      title: "Easy Booking",
      desc: "Schedule appointments in just a few clicks with a simple booking system.",
      color: "purple",
    },
    {
      icon: <Users size={30} />,
      title: "Community Support",
      desc: "Join a welcoming community to share experiences and receive guidance.",
      color: "green",
    },
    {
      icon: <Accessibility size={30} />,
      title: "Accessibility First",
      desc: "Designed to be inclusive with accessibility features for everyone.",
      color: "cyan",
    },
    {
      icon: <HeartHandshake size={30} />,
      title: "Personalized Care",
      desc: "Receive recommendations tailored to your unique support needs.",
      color: "orange",
    },
    {
      icon: <Bell size={30} />,
      title: "Smart Notifications",
      desc: "Stay updated with appointment reminders and important alerts.",
      color: "pink",
    },
  ];

  return (
    <section className="features-section" id="features">

      <div className="features-heading">
        <h2>Why Choose AbilityConnect?</h2>
        <p>
          Everything you need to find trusted support in one secure platform.
        </p>
      </div>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>

            <div className={`feature-icon ${feature.color}`}>
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>

            <p>{feature.desc}</p>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Features;