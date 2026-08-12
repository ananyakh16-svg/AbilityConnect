import "./FeaturedProviders.css";

function FeaturedProviders() {

    const providers = [
        {
            name: "Dr. Sarah Johnson",
            role: "Physiotherapist",
            experience: "8+ Years",
            rating: "⭐ 4.9"
        },
        {
            name: "Michael Thomas",
            role: "Special Educator",
            experience: "6+ Years",
            rating: "⭐ 4.8"
        },
        {
            name: "Emily Davis",
            role: "Caregiver",
            experience: "5+ Years",
            rating: "⭐ 4.9"
        }
    ];

    return (

        <section className="providers">

            <h2>Featured Providers</h2>

            <p className="providers-subtitle">
                Meet some of our trusted professionals dedicated to empowering lives.
            </p>

            <div className="providers-grid">

                {providers.map((provider, index) => (

                    <div className="provider-card" key={index}>

                        <div className="provider-avatar">
                            {provider.name.charAt(0)}
                        </div>

                        <h3>{provider.name}</h3>

                        <span className="role">
                            {provider.role}
                        </span>

                        <p>{provider.experience}</p>

                        <div className="rating">
                            {provider.rating}
                        </div>

                        <button className="view-btn">
                            View Profile
                        </button>

                    </div>

                ))}

            </div>

        </section>

    );

}

export default FeaturedProviders;