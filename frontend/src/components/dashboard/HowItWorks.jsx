import "./HowItWorks.css";

function HowItWorks() {

    const steps = [
        {
            icon: "🔍",
            title: "Search Services",
            description:
                "Browse trusted caregivers, trainers and assistive services based on your needs."
        },
        {
            icon: "🤝",
            title: "Connect",
            description:
                "Choose a verified provider and securely request the support you need."
        },
        {
            icon: "❤️",
            title: "Receive Support",
            description:
                "Get personalized care, monitor your appointments and stay connected."
        }
    ];

    return (
        <section className="how-it-works">

            <h2>How AbilityConnect Works</h2>

            <p className="section-description">
                Getting the right support is simple, secure and accessible.
            </p>

            <div className="steps-container">

                {steps.map((step, index) => (

                    <div className="step-card" key={index}>

                        <div className="step-icon">
                            {step.icon}
                        </div>

                        <h3>{step.title}</h3>

                        <p>{step.description}</p>

                    </div>

                ))}

            </div>

        </section>
    );
}

export default HowItWorks;