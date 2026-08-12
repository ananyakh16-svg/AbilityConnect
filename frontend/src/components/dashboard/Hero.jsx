import "./Hero.css";
import heroImage from "../../assets/hero.svg";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../api/api";

function Hero() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        full_name: "",
    });

    useEffect(() => {
        fetchUser();
    }, []);

    const fetchUser = async () => {
        try {
            const response = await api.get("/profile/");
            setUser(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const getGreeting = () => {

        const hour = new Date().getHours();

        if (hour < 12) return "Good Morning";

        if (hour < 17) return "Good Afternoon";

        return "Good Evening";
    };

    return (

        <section className="hero">

            <div className="hero-content">

                <span className="welcome-badge">

                    {getGreeting()} 👋

                </span>

                <h1>

                    {getGreeting()},
                    {" "}
                    {user.full_name || "User"}

                </h1>

                <p>

                    Welcome back to AbilityConnect.

                    Search healthcare professionals,
                    manage appointments and stay
                    connected with your care journey.

                </p>

                <div className="hero-buttons">

                    <button
                        className="primary-btn"
                        onClick={() =>
                            navigate("/search-services")
                        }
                    >
                        Find Professionals

                        <FaArrowRight />

                    </button>

                    <button
                        className="secondary-btn"
                        onClick={() =>
                            navigate("/user/appointments")
                        }
                    >
                        My Appointments
                    </button>

                </div>

            </div>

            <div className="hero-image">

                <img
                    src={heroImage}
                    alt="AbilityConnect"
                    className="hero-svg"
                />

            </div>

        </section>

    );
}

export default Hero;