import { useEffect, useState } from "react";
import "../../styles/UserProfile.css";

import Sidebar from "../../components/dashboard/Sidebar";
import Topbar from "../../components/dashboard/Topbar";

import api from "../../api/api";

import {
    User,
    Mail,
    Phone,
    MapPin,
    Shield,
    Edit,
} from "lucide-react";

function UserProfile() {

    const [user, setUser] = useState({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        role: "",
        support: "",
        emergency: "",

        specialization: "",
        qualification: "",
        experience: "",
        location: "",
        consultation_fee: "",
        availability: "",
        bio: "",
    });

    const [editing, setEditing] = useState(false);

    const [showModal, setShowModal] = useState(false);

    const [loading, setLoading] = useState(true);

    const isProfessional = user.role === "professional";

    useEffect(() => {

        fetchProfile();

    }, []);

    const fetchProfile = async () => {

        try {

            const response = await api.get("/profile/");

            setUser({
                fullName: response.data.full_name || "",
                email: response.data.email || "",
                phone: response.data.phone || "",
                address: response.data.address || "",
                role: response.data.role || "",
                support: response.data.support || "",
                emergency: response.data.emergency || "",
                specialization: response.data.specialization || "",
                qualification: response.data.qualification || "",
                experience: response.data.experience || "",
                location: response.data.location || "",
                consultation_fee: response.data.consultation_fee || "",
                availability: response.data.availability || "",
                bio: response.data.bio || "",
            });

        } catch (error) {

            console.error("Profile fetch failed:", error);

        } finally {

            setLoading(false);

        }

    };

    const handleSave = async () => {

        try {

            await api.put("/profile/", {

                full_name: user.fullName,
                phone: user.phone,

                address: user.address,
                support: user.support,
                emergency: user.emergency,

                specialization: user.specialization,
                qualification: user.qualification,
                experience: user.experience,
                location: user.location,
                consultation_fee: user.consultation_fee,
                availability: user.availability,
                bio: user.bio,

            });

            fetchProfile();

            setEditing(false);

            alert("Profile updated successfully!");

        } catch (error) {

            alert("Unable to update profile.");

        }

    };

    if (loading) {

        return (

            <div className="dashboard">

                <Sidebar />

                <div className="main-content">

                    <Topbar />

                    <div
                        style={{
                            color: "white",
                            padding: "40px",
                            fontSize: "22px",
                        }}
                    >
                        Loading Profile...
                    </div>

                </div>

            </div>

        );

    }

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="main-content">

                <Topbar />

                <div className="profile-page">

                    <div className="profile-banner">

                        <div className="profile-avatar">

                            <User size={70} />

                        </div>

                        <div className="profile-info">

                            {editing ? (
                                <input
                                    className="profile-name-input"
                                    value={user.fullName}
                                    onChange={(e) =>
                                        setUser({
                                            ...user,
                                            fullName: e.target.value,
                                        })
                                    }
                                />
                            ) : (
                                <h1>{user.fullName}</h1>
                            )}

                            <p>{user.role}</p>

                            <button
                                className="edit-profile-btn"
                                onClick={() => setEditing(!editing)}
                            >

                                <Edit size={18} />

                                {editing ? "Cancel" : "Edit Profile"}

                            </button>

                        </div>

                    </div>

                    <div className="profile-card">

                        <h2>
                            {isProfessional ? "Professional Information" : "Personal Information"}
                        </h2>

                        <div className="profile-grid">

                            <div className="info-box">

                                <Mail size={20} />

                                <div>

                                    <span>Email</span>

                                    <h4>{user.email}</h4>

                                </div>

                            </div>

                            <div className="info-box">

                                <Phone size={20} />

                                <div>

                                    <span>Phone</span>

                                    {editing ? (
                                        <input
                                            value={user.phone}
                                            onChange={(e) =>
                                                setUser({
                                                    ...user,
                                                    phone: e.target.value,
                                                })
                                            }
                                        />
                                    ) : (
                                        <h4>{user.phone}</h4>
                                    )}

                                </div>

                            </div>

                            {!isProfessional && (
                                <>
                                    <div className="info-box">

                                        <MapPin size={20} />

                                        <div>

                                            <span>Address</span>

                                            {editing ? (
                                                <input
                                                    value={user.address}
                                                    onChange={(e) =>
                                                        setUser({
                                                            ...user,
                                                            address: e.target.value,
                                                        })
                                                    }
                                                />
                                            ) : (
                                                <h4>{user.address || "Not Added"}</h4>
                                            )}

                                        </div>

                                    </div>

                                    <div className="info-box">

                                        <Shield size={20} />

                                        <div>

                                            <span>Support Required</span>

                                            {editing ? (
                                                <input
                                                    value={user.support}
                                                    onChange={(e) =>
                                                        setUser({
                                                            ...user,
                                                            support: e.target.value,
                                                        })
                                                    }
                                                />
                                            ) : (
                                                <h4>{user.support || "Not Added"}</h4>
                                            )}

                                        </div>

                                    </div>
                                </>
                            )}

                            {isProfessional && (
                                <>
                                    <div className="info-box">

                                        <User size={20} />

                                        <div>

                                            <span>Specialization</span>

                                            {editing ? (
                                                <input
                                                    value={user.specialization}
                                                    onChange={(e) =>
                                                        setUser({
                                                            ...user,
                                                            specialization: e.target.value,
                                                        })
                                                    }
                                                />
                                            ) : (
                                                <h4>{user.specialization || "Not Added"}</h4>
                                            )}

                                        </div>

                                    </div>

                                    <div className="info-box">

                                        <User size={20} />

                                        <div>

                                            <span>Qualification</span>

                                            {editing ? (
                                                <input
                                                    value={user.qualification}
                                                    onChange={(e) =>
                                                        setUser({
                                                            ...user,
                                                            qualification: e.target.value,
                                                        })
                                                    }
                                                />
                                            ) : (
                                                <h4>{user.qualification || "Not Added"}</h4>
                                            )}

                                        </div>

                                    </div>

                                    <div className="info-box">

                                        <User size={20} />

                                        <div>

                                            <span>Experience</span>

                                            {editing ? (
                                                <input
                                                    value={user.experience}
                                                    onChange={(e) =>
                                                        setUser({
                                                            ...user,
                                                            experience: e.target.value,
                                                        })
                                                    }
                                                />
                                            ) : (
                                                <h4>{user.experience || "Not Added"}</h4>
                                            )}

                                        </div>

                                    </div>

                                    <div className="info-box">

                                        <MapPin size={20} />

                                        <div>

                                            <span>Location</span>

                                            {editing ? (
                                                <input
                                                    value={user.location}
                                                    onChange={(e) =>
                                                        setUser({
                                                            ...user,
                                                            location: e.target.value,
                                                        })
                                                    }
                                                />
                                            ) : (
                                                <h4>{user.location || "Not Added"}</h4>
                                            )}

                                        </div>

                                    </div>

                                    <div className="info-box">

                                        <Phone size={20} />

                                        <div>

                                            <span>Consultation Fee</span>

                                            {editing ? (
                                                <input
                                                    value={user.consultation_fee}
                                                    onChange={(e) =>
                                                        setUser({
                                                            ...user,
                                                            consultation_fee: e.target.value,
                                                        })
                                                    }
                                                />
                                            ) : (
                                                <h4>
                                                    {user.consultation_fee
                                                        ? `₹${user.consultation_fee}`
                                                        : "Not Added"}
                                                </h4>
                                            )}

                                        </div>

                                    </div>

                                    <div className="info-box">

                                        <Phone size={20} />

                                        <div>

                                            <span>Availability</span>

                                            {editing ? (
                                                <input
                                                    value={user.availability}
                                                    onChange={(e) =>
                                                        setUser({
                                                            ...user,
                                                            availability: e.target.value,
                                                        })
                                                    }
                                                />
                                            ) : (
                                                <h4>{user.availability || "Not Added"}</h4>
                                            )}

                                        </div>

                                    </div>
                                </>
                            )}

                        </div>

                    </div>

                    {!isProfessional && (
                        <div className="profile-card">
                            <h2>Emergency Contact</h2>

                            <div className="info-box">
                                <Phone size={20} />

                                <div>
                                    <span>Emergency Contact</span>

                                    {editing ? (
                                        <input
                                            value={user.emergency}
                                            onChange={(e) =>
                                                setUser({
                                                    ...user,
                                                    emergency: e.target.value,
                                                })
                                            }
                                        />
                                    ) : (
                                        <h4>{user.emergency || "Not Added"}</h4>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {isProfessional && (
                        <div className="profile-card">
                            <h2>Professional Bio</h2>

                            {editing ? (
                                <textarea
                                    rows="5"
                                    value={user.bio}
                                    onChange={(e) =>
                                        setUser({
                                            ...user,
                                            bio: e.target.value,
                                        })
                                    }
                                />
                            ) : (
                                <p style={{ color: "white", lineHeight: "1.8" }}>
                                    {user.bio || "No bio added yet."}
                                </p>
                            )}
                        </div>
                    )}

                    {editing && (
                        <div className="profile-save-footer">
                            <button
                                className="save-profile-btn"
                                onClick={handleSave}
                            >
                                Save Changes
                            </button>
                        </div>
                    )}

                </div>

                {showModal && (
                    <div className="modal-overlay">
                        <div className="edit-modal">
                            <h2>Edit Profile</h2>

                            <div className="input-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    value={user.fullName}
                                    onChange={(e) =>
                                        setUser({
                                            ...user,
                                            fullName: e.target.value,
                                        })
                                    }
                                />
                            </div>

                            <div className="input-group">
                                <label>Phone Number</label>
                                <input
                                    type="text"
                                    placeholder="Enter your phone number"
                                    value={user.phone}
                                    onChange={(e) =>
                                        setUser({
                                            ...user,
                                            phone: e.target.value,
                                        })
                                    }
                                />
                            </div>

                            <div className="input-group">
                                <label>Address</label>
                                <textarea
                                    placeholder="Enter your address"
                                    value={user.address}
                                    onChange={(e) =>
                                        setUser({
                                            ...user,
                                            address: e.target.value,
                                        })
                                    }
                                />
                            </div>

                            <div className="input-group">
                                <label>Support Required</label>
                                <input
                                    type="text"
                                    placeholder="Enter support needed"
                                    value={user.support}
                                    onChange={(e) =>
                                        setUser({
                                            ...user,
                                            support: e.target.value,
                                        })
                                    }
                                />
                            </div>

                            <div className="input-group">
                                <label>Emergency Contact</label>
                                <input
                                    type="text"
                                    placeholder="Enter emergency contact"
                                    value={user.emergency}
                                    onChange={(e) =>
                                        setUser({
                                            ...user,
                                            emergency: e.target.value,
                                        })
                                    }
                                />
                            </div>

                            <div className="modal-buttons">
                                <button
                                    className="cancel-btn"
                                    onClick={() => setShowModal(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    className="save-btn"
                                    onClick={handleSave}
                                >
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            </div>

        </div>

    );

}

export default UserProfile;