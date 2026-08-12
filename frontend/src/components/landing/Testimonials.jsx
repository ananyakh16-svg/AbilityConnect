import "./Testimonials.css";
import { Star } from "lucide-react";

function Testimonials() {

  const testimonials = [

    {
      name: "Anita R.",
      role: "Parent",
      review:
        "AbilityConnect made it easy to find a qualified speech therapist for my son. The booking process was simple and stress-free.",
    },

    {
      name: "Rahul K.",
      role: "Wheelchair User",
      review:
        "The platform helped me connect with a physiotherapist nearby. I appreciate the accessibility-focused design.",
    },

    {
      name: "Dr. Meera S.",
      role: "Physiotherapist",
      review:
        "Joining AbilityConnect allowed me to reach more people who genuinely needed professional support.",
    },

  ];

  return (

    <section className="testimonial-section">

      <div className="testimonial-heading">

        <span>TESTIMONIALS</span>

        <h2>What People Say</h2>

        <p>
          Experiences shared by members of the AbilityConnect community.
        </p>

      </div>

      <div className="testimonial-grid">

        {testimonials.map((item, index) => (

          <div className="testimonial-card" key={index}>

            <div className="stars">
              <Star fill="#FBBF24" color="#FBBF24" />
              <Star fill="#FBBF24" color="#FBBF24" />
              <Star fill="#FBBF24" color="#FBBF24" />
              <Star fill="#FBBF24" color="#FBBF24" />
              <Star fill="#FBBF24" color="#FBBF24" />
            </div>

            <p className="review">
              "{item.review}"
            </p>

            <div className="user">

              <div className="avatar">
                {item.name.charAt(0)}
              </div>

              <div>

                <h4>{item.name}</h4>

                <span>{item.role}</span>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>

  );

}

export default Testimonials;