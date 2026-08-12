import { useEffect, useState } from "react";
import "../../styles/ProviderProfile.css";
import Sidebar from "../../components/dashboard/Sidebar";
import Topbar from "../../components/dashboard/Topbar";
import api from "../../api/api";

import {
    User,
    MapPin,
    Star,
    BadgeCheck,
    Calendar,
    Award,
    IndianRupee,
    Home,
    Building2,
    CheckCircle,
} from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";

function ProviderProfile() {

    const navigate = useNavigate();

    const { id } = useParams();

    const [provider, setProvider] = useState(null);

    useEffect(() => {

        fetchProvider();

    }, []);

    const fetchProvider = async () => {

        try {

            const response = await api.get(
                `/professionals/${id}/`
            );

            setProvider(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    if (!provider) {

        return (

            <div className="dashboard">

                <Sidebar />

                <div className="main-content">

                    <Topbar />

                    <h2
                        style={{
                            color: "white",
                            padding: "40px",
                        }}
                    >
                        Loading...
                    </h2>

                </div>

            </div>

        );

    }

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="main-content">

                <Topbar />

                <div className="provider-profile">

                    <div className="profile-hero">

                        <div className="provider-avatar">

                            {(provider.full_name || "P").charAt(0)}

                        </div>

                        <div className="hero-content">

                            <h1>{provider.full_name}</h1>

                            <p className="specialization">

                                {provider.specialization}

                            </p>

                            <div className="rating-row">

                                <Star
                                    size={18}
                                    fill="#FFD43B"
                                    color="#FFD43B"
                                />

                                <span>4.8</span>

                                <small>(120 Reviews)</small>

                            </div>

                            <div className="hero-grid">

                                <span>

                                    <BadgeCheck size={17} />

                                    Verified

                                </span>

                                <span>

                                    <MapPin size={17} />

                                    {provider.location}

                                </span>

                                <span>

                                    <Calendar size={17} />

                                    {provider.experience}

                                </span>

                                <span>

                                    <Award size={17} />

                                    {provider.qualification}

                                </span>

                                <span>

                                    <IndianRupee size={17} />

                                    ₹{provider.consultation_fee}

                                </span>

                                <span>

                                    {provider.offers_home_visit ? (

                                        <>

                                            <Home size={17} />

                                            Home Visit Available

                                        </>

                                    ) : (

                                        <>

                                            <Building2 size={17} />

                                            Clinic Only

                                        </>

                                    )}

                                </span>

                            </div>

                        </div>

                    </div>

                    <div className="info-card">

                        <h2>About</h2>

                        <p>

                            {provider.bio ||

                                "Professional information has not been added yet."}

                        </p>

                    </div>

                    <div className="info-card">

                        <h2>

                            Services

                        </h2>

                        <div className="services">

                            <div>

                                <CheckCircle size={18} />

                                Clinic Consultation

                            </div>

                            {provider.offers_home_visit && (

                                <div>

                                    <CheckCircle size={18} />

                                    Home Visit

                                </div>

                            )}

                            <div>

                                <CheckCircle size={18} />

                                Appointment Booking

                            </div>

                        </div>

                    </div>

                    <div className="info-card">

                        <h2>Availability</h2>

                        <p>

                            {provider.availability ||

                                "Availability not updated."}

                        </p>

                    </div>

                    {provider.offers_home_visit && (

                        <div className="info-card">

                            <h2>Home Visit</h2>

                            <p>

                                Fee : ₹{provider.home_visit_fee}

                            </p>

                            <p>

                                Service Area :

                                {provider.service_area}

                            </p>

                            <p>

                                Maximum Travel :

                                {provider.max_travel_distance} KM

                            </p>

                        </div>

                    )}

                    <button

                        className="book-now-btn"

                        onClick={() =>

                            navigate(

                                `/book-appointment/${provider.id}`

                            )

                        }

                    >

                        Book Appointment

                    </button>

                </div>

            </div>

        </div>

    );

}

export default ProviderProfile;