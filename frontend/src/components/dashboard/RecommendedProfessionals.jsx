import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";

import {
  MapPin,
  IndianRupee,
  Home,
  ArrowRight,
} from "lucide-react";

import "./RecommendedProfessionals.css";

function RecommendedProfessionals() {
  const [professionals, setProfessionals] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    fetchProfessionals();
  }, []);

  const fetchProfessionals = async () => {
    try {
      const response = await api.get("/professionals/");

      setProfessionals(response.data.slice(0, 3));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="recommended-section">

      <div className="recommended-header">

        <div>
          <h2>Recommended Professionals</h2>

          <p>
            Find trusted professionals available for your care.
          </p>
        </div>

        <button
          className="view-all-btn"
          onClick={() => navigate("/search-services")}
        >
          View All

          <ArrowRight size={18} />
        </button>

      </div>

      <div className="recommended-grid">

        {professionals.map((provider) => (

          <div
            key={provider.id}
            className="recommended-card"
          >

            <div className="recommended-avatar">

              {(provider.full_name || "P")
                .charAt(0)
                .toUpperCase()}

            </div>

            <h3>{provider.full_name}</h3>

            <p className="specialization">
              {provider.specialization ||
                "Healthcare Professional"}
            </p>

            <div className="recommended-details">

              <span>

                <MapPin size={16} />

                {provider.location || "Location not added"}

              </span>

              <span>

                <IndianRupee size={16} />

                {provider.consultation_fee
                  ? provider.consultation_fee
                  : "Free"}

              </span>

              {provider.offers_home_visit && (

                <span>

                  <Home size={16} />

                  Home Visit

                </span>

              )}

            </div>

            <div className="recommended-buttons">

              <button
                className="profile-btn"
                onClick={() =>
                  navigate(`/provider/${provider.id}`)
                }
              >
                View Profile
              </button>

              <button
                className="book-btn"
                onClick={() =>
                  navigate(`/book-appointment/${provider.id}`)
                }
              >
                Book
              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default RecommendedProfessionals;