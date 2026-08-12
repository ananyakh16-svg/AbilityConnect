import {
    MapPin,
    BadgeCheck,
    Calendar,
    IndianRupee,
    Home,
    Building2,
    Star,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import "./ProviderCard.css";

function ProviderCard({ provider }) {

    const navigate = useNavigate();

    return (
        <div className="provider-card">

            <div className="provider-top">

                <div className="provider-avatar">
                    {(provider.full_name || "P").charAt(0)}
                </div>

                <div className="provider-info">

                    <div className="provider-name-row">

                        <h3>{provider.full_name}</h3>

                        {provider.verification_status === "approved" && (
                            <span className="verified-badge">
                                <BadgeCheck size={15} />
                                Verified
                            </span>
                        )}

                    </div>

                    <p className="profession">
                        {provider.specialization || "Healthcare Professional"}
                    </p>

                    <div className="rating">
                        <Star
                            size={15}
                            fill="#FFD43B"
                            color="#FFD43B"
                        />
                        <span>4.8</span>
                        <small>(120 Reviews)</small>
                    </div>

                </div>

            </div>

            <div className="provider-details">

                <div className="detail">
                    <MapPin size={17} />
                    {provider.location || "Location not added"}
                </div>

                <div className="detail">
                    <Calendar size={17} />
                    {provider.experience || "Experience not added"}
                </div>

                <div className="detail">
                    <IndianRupee size={17} />
                    ₹{provider.consultation_fee || "Free"}
                </div>

                <div className="detail">
                    {provider.offers_home_visit ? (
                        <>
                            <Home size={17} />
                            Home Visit
                        </>
                    ) : (
                        <>
                            <Building2 size={17} />
                            Clinic Only
                        </>
                    )}
                </div>

                {provider.offers_home_visit && (
                    <div className="detail">
                        <IndianRupee size={17} />
                        Home Fee ₹{provider.home_visit_fee}
                    </div>
                )}

            </div>

            <div className="provider-actions">

                <button
                    className="view-btn"
                    onClick={() => navigate(`/provider/${provider.id}`)}
                >
                    View Profile
                </button>

                <button
                    className="book-btn"
                    onClick={() => navigate(`/book-appointment/${provider.id}`)}
                >
                    Book Now
                </button>

            </div>

        </div>
    );
}

export default ProviderCard;