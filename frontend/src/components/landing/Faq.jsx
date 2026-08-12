import "./Faq.css";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

function Faq() {

  const faqs = [
    {
      question: "Is AbilityConnect free to use?",
      answer:
        "Yes. Users can create an account and explore services for free. Some professional services may have their own consultation charges.",
    },
    {
      question: "Are all professionals verified?",
      answer:
        "Yes. Every listed caregiver, therapist and specialist goes through a verification process before appearing on the platform.",
    },
    {
      question: "Can I book appointments online?",
      answer:
        "Absolutely! You can search providers, view their availability and book appointments directly through the platform.",
    },
    {
      question: "Who can use AbilityConnect?",
      answer:
        "AbilityConnect is designed for differently-abled individuals, caregivers, families and professionals seeking accessible support services.",
    },
  ];

  const [open, setOpen] = useState(0);

  return (
    <section className="faq-section">

      <div className="faq-heading">
        <span>FAQ</span>
        <h2>Frequently Asked Questions</h2>
        <p>Everything you need to know about AbilityConnect.</p>
      </div>

      <div className="faq-container">

        {faqs.map((faq, index) => (

          <div className="faq-card" key={index}>

            <button
              className="faq-question"
              onClick={() => setOpen(open === index ? -1 : index)}
            >

              <span>{faq.question}</span>

              <ChevronDown
                className={open === index ? "rotate" : ""}
              />

            </button>

            {open === index && (
              <div className="faq-answer">
                {faq.answer}
              </div>
            )}

          </div>

        ))}

      </div>

    </section>
  );
}

export default Faq;