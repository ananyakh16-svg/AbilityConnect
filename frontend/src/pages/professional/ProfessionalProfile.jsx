import { useEffect, useState } from "react";
import "../../styles/UserProfile.css";
import ProfessionalLayout from "../../components/professional/ProfessionalLayout";
import api, { getStoredToken } from "../../api/api";
import {
    User,
    Mail,
    Phone,
    MapPin,
    Briefcase,
    GraduationCap,
    Edit,
} from "lucide-react";

function ProfessionalProfile() {

    const [professional, setProfessional] = useState({
        fullName: "",
        email: "",
        phone: "",
        specialization: "",
        qualification: "",
        experience: "",
        location: "",
        address: "",
        support: "",
        emergency: "",
        consultation_fee: "",
        availability: "",
        bio: "",

        offers_home_visit: false,
        home_visit_fee: "",
        max_travel_distance: "",
        service_area: "",
    });

    const [editing, setEditing] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {

        try {

            const response = await api.get("/profile/");

            setProfessional({
                fullName: response.data.full_name || "",
                email: response.data.email || "",
                phone: response.data.phone || "",
                specialization: response.data.specialization || "",
                qualification: response.data.qualification || "",
                experience: response.data.experience || "",
                location: response.data.location || "",
                address: response.data.address || "",
                support: response.data.support || "",
                emergency: response.data.emergency || "",
                consultation_fee: response.data.consultation_fee || "",
                availability: response.data.availability || "",
                bio: response.data.bio || "",

                offers_home_visit:
                    response.data.offers_home_visit || false,

                home_visit_fee:
                    response.data.home_visit_fee || "",

                max_travel_distance:
                    response.data.max_travel_distance || "",

                service_area:
                    response.data.service_area || "",
            });

        } catch (error) {

            console.error("Profile fetch failed:", error);

        } finally {

            setLoading(false);

        }

    };

    const handleSave = async () => {

        try {

            const token = getStoredToken();

            api.defaults.headers.common.Authorization =
                token ? `Bearer ${token}` : "";

            const response = await api.put(
                "/profile/",
                {
                    full_name: professional.fullName,
                    phone: professional.phone,

                    address: professional.address,
                    support: professional.support,
                    emergency: professional.emergency,

                    specialization: professional.specialization,
                    qualification: professional.qualification,
                    experience: professional.experience,
                    location: professional.location,

                    consultation_fee:
                        professional.consultation_fee,

                    availability:
                        professional.availability,

                    bio: professional.bio,

                    offers_home_visit:
                        professional.offers_home_visit,

                    home_visit_fee:
                        professional.home_visit_fee,

                    max_travel_distance:
                        professional.max_travel_distance,

                    service_area:
                        professional.service_area,
                },
                {
                    headers: {
                        Authorization:
                            token ? `Bearer ${token}` : "",
                    },
                }
            );

            await fetchProfile();

            setEditing(false);

            alert(
                response.data?.message ||
                "Profile updated successfully!"
            );

        } catch (error) {

            console.error(
                "Profile update failed:",
                error
            );

            alert(
                error.response?.data?.detail ||
                error.response?.data?.message ||
                "Unable to update profile."
            );

        }

    };

    if (loading) {

        return (

            <ProfessionalLayout>

                <div className="profile-page">

                    <div className="profile-banner">

                        <div className="profile-avatar">
                            <User size={70} />
                        </div>

                        <div className="profile-info">
                            <h1>Loading Profile...</h1>
                        </div>

                    </div>

                </div>

            </ProfessionalLayout>

        );

    }

    return (

        <ProfessionalLayout>

            <div className="profile-page">

                <div className="profile-banner">

                    <div className="profile-avatar">
                        <User size={70} />
                    </div>

                    <div className="profile-info">

                        {editing ? (
                            <input
                                className="profile-name-input"
                                value={professional.fullName}
                                onChange={(e) =>
                                    setProfessional({
                                        ...professional,
                                        fullName: e.target.value,
                                    })
                                }
                            />
                        ) : (
                            <h1>{professional.fullName}</h1>
                        )}

                        <p>
                            {professional.specialization || "Professional"}
                        </p>

                        <div
                            style={{
                                display: "flex",
                                gap: "10px",
                                marginTop: "15px",
                            }}
                        >

                            <button
                                className="edit-profile-btn"
                                onClick={() => {
                                    if (editing) {
                                        setEditing(false);
                                    } else {
                                        setEditing(true);
                                    }
                                }}
                            >
                                <Edit size={18} />
                                {editing
                                    ? "Cancel"
                                    : "Edit Profile"}
                            </button>

                            {editing && (
                                <button
                                    className="save-btn"
                                    onClick={handleSave}
                                >
                                    Save
                                </button>
                            )}

                        </div>

                    </div>

                </div>
                                <div className="profile-card">

                    <h2>Professional Information</h2>

                    <div className="profile-grid">

                        <div className="info-box">
                            <Mail size={20} />
                            <div>
                                <span>Email</span>
                                <h4>{professional.email}</h4>
                            </div>
                        </div>

                        <div className="info-box">
                            <Phone size={20} />
                            <div>
                                <span>Phone</span>

                                {editing ? (
                                    <input
                                        value={professional.phone}
                                        onChange={(e) =>
                                            setProfessional({
                                                ...professional,
                                                phone: e.target.value,
                                            })
                                        }
                                    />
                                ) : (
                                    <h4>{professional.phone}</h4>
                                )}
                            </div>
                        </div>

                        <div className="info-box">
                            <Briefcase size={20} />
                            <div>
                                <span>Experience</span>

                                {editing ? (
                                    <input
                                        value={professional.experience}
                                        onChange={(e) =>
                                            setProfessional({
                                                ...professional,
                                                experience: e.target.value,
                                            })
                                        }
                                    />
                                ) : (
                                    <h4>{professional.experience}</h4>
                                )}
                            </div>
                        </div>

                        <div className="info-box">
                            <GraduationCap size={20} />
                            <div>
                                <span>Qualification</span>

                                {editing ? (
                                    <input
                                        value={professional.qualification}
                                        onChange={(e) =>
                                            setProfessional({
                                                ...professional,
                                                qualification: e.target.value,
                                            })
                                        }
                                    />
                                ) : (
                                    <h4>{professional.qualification}</h4>
                                )}
                            </div>
                        </div>

                        <div className="info-box">
                            <MapPin size={20} />
                            <div>
                                <span>Location</span>

                                {editing ? (
                                    <input
                                        value={professional.location}
                                        onChange={(e) =>
                                            setProfessional({
                                                ...professional,
                                                location: e.target.value,
                                            })
                                        }
                                    />
                                ) : (
                                    <h4>{professional.location}</h4>
                                )}
                            </div>
                        </div>

                        <div className="info-box">
                            <MapPin size={20} />
                            <div>
                                <span>Specialization</span>

                                {editing ? (
                                    <input
                                        value={professional.specialization}
                                        onChange={(e) =>
                                            setProfessional({
                                                ...professional,
                                                specialization: e.target.value,
                                            })
                                        }
                                    />
                                ) : (
                                    <h4>{professional.specialization}</h4>
                                )}
                            </div>
                        </div>

                    </div>

                </div>

                <div className="profile-card">

                    <h2>Home Visit Settings</h2>

                    <div className="profile-grid">

                        <div className="info-box">

                            <div>

                                <span>Offers Home Visit</span>

                                {editing ? (

                                    <label style={{ marginTop: "10px", display: "block" }}>

                                        <input
                                            type="checkbox"
                                            checked={professional.offers_home_visit}
                                            onChange={(e) =>
                                                setProfessional({
                                                    ...professional,
                                                    offers_home_visit: e.target.checked,
                                                })
                                            }
                                        />

                                        {" "}Enable Home Visit

                                    </label>

                                ) : (

                                    <h4>
                                        {professional.offers_home_visit ? "Yes" : "No"}
                                    </h4>

                                )}

                            </div>

                        </div>

                        {professional.offers_home_visit && (
    <>
        <div className="info-box">

            <div>

                <span>Home Visit Fee (₹)</span>

                {editing ? (
                    <input
                        type="number"
                        value={professional.home_visit_fee}
                        onChange={(e) =>
                            setProfessional({
                                ...professional,
                                home_visit_fee: e.target.value,
                            })
                        }
                    />
                ) : (
                    <h4>₹ {professional.home_visit_fee}</h4>
                )}

            </div>

        </div>

        <div className="info-box">

            <div>

                <span>Maximum Travel Distance</span>

                {editing ? (
                    <input
                        type="number"
                        value={professional.max_travel_distance}
                        onChange={(e) =>
                            setProfessional({
                                ...professional,
                                max_travel_distance: e.target.value,
                            })
                        }
                    />
                ) : (
                    <h4>{professional.max_travel_distance} KM</h4>
                )}

            </div>

        </div>

        <div className="info-box">

            <div>

                <span>Service Area</span>

                {editing ? (
                    <textarea
                        rows={4}
                        value={professional.service_area}
                        onChange={(e) =>
                            setProfessional({
                                ...professional,
                                service_area: e.target.value,
                            })
                        }
                    />
                ) : (
                    <h4>{professional.service_area}</h4>
                )}

            </div>

        </div>
    </>
)}

                    </div>

                </div>
                            </div>

        </ProfessionalLayout>

    );

}

export default ProfessionalProfile;