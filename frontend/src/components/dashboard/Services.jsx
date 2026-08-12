import "./Services.css";

function Services() {

    const services = [
        {
            icon: "👩‍⚕️",
            title: "Caregivers",
            description:
                "Find trusted caregivers for daily assistance and support."
        },
        {
            icon: "🎓",
            title: "Trainers",
            description:
                "Connect with skilled trainers for personal development."
        },
        {
            icon: "🦽",
            title: "Assistive Services",
            description:
                "Access tools and services that improve independence."
        },
        {
            icon: "🏠",
            title: "Home Visits",
            description:
                "Get professional support at your doorstep."
        }
    ];


    return (

        <section className="services">

            <h2>
                Our Services
            </h2>

            <p className="services-subtitle">
                Connecting you with the right support whenever you need it.
            </p>


            <div className="service-container">

                {
                    services.map((service,index)=>(

                        <div 
                            className="service-card"
                            key={index}
                        >

                            <div className="service-icon">
                                {service.icon}
                            </div>


                            <h3>
                                {service.title}
                            </h3>


                            <p>
                                {service.description}
                            </p>


                        </div>

                    ))
                }

            </div>

        </section>

    );
}

export default Services;