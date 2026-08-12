import { useEffect, useState } from "react";
import {
    Search,
    CheckCircle,
    XCircle,
    Eye,
    Stethoscope,
    MapPin,
    Trash2,
    UserCog,
} from "lucide-react";

import "../../styles/Admin.css";
import AdminSidebar from "../../components/admin/AdminSidebar";
import api from "../../api/api";

function ManageProfessionals() {

    const [professionals, setProfessionals] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [specialization, setSpecialization] = useState("");
    const [selectedProfessional, setSelectedProfessional] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const timer = setTimeout(() => {

            loadProfessionals();

        }, 300);

        return () => clearTimeout(timer);

    }, [searchTerm, specialization]);


    const loadProfessionals = async () => {

        setLoading(true);

        try {

            const response = await api.get("/admin/professionals/", {
                params: {
                    search: searchTerm,
                    specialization,
                },
            });

            setProfessionals(response.data || []);
            setError("");

        } catch (err) {

            console.error(err);
            setError("Unable to load professionals.");

        } finally {

            setLoading(false);

        }

    };


    const handleVerify = async (professional, status) => {

        try {

            const response = await api.patch(
                `/admin/professionals/${professional.id}/`,
                {
                    verification_status: status,
                }
            );

            setProfessionals((current) =>
                current.map((item) =>
                    item.id === professional.id
                        ? {
                              ...item,
                              verification_status:
                                  response.data.verification_status,
                          }
                        : item
                )
            );

        } catch (err) {

            console.error(err);
            setError("Unable to update verification.");

        }

    };


    const handleToggleStatus = async (professional) => {

        try {

            const response = await api.patch(
                `/admin/professionals/${professional.id}/`,
                {
                    is_active: !professional.is_active,
                }
            );

            setProfessionals((current) =>
                current.map((item) =>
                    item.id === professional.id
                        ? {
                              ...item,
                              is_active: response.data.is_active,
                          }
                        : item
                )
            );

        } catch (err) {

            console.error(err);
            setError("Unable to update professional status.");

        }

    };


    const handleDelete = async (professionalId) => {

        if (!window.confirm("Delete this professional?")) return;

        try {

            await api.delete(`/admin/professionals/${professionalId}/`);

            setProfessionals((current) =>
                current.filter(
                    (professional) =>
                        professional.id !== professionalId
                )
            );

            if (selectedProfessional?.id === professionalId) {
                setSelectedProfessional(null);
            }

        } catch (err) {

            console.error(err);
            setError("Unable to delete professional.");

        }

    };


    return (

        <div className="dashboard">

            <AdminSidebar />

            <div className="main-content">

                <h1 className="admin-title">
                    Healthcare Professionals
                </h1>

                <div className="admin-search">

                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search professionals..."
                        value={searchTerm}
                        onChange={(event) =>
                            setSearchTerm(event.target.value)
                        }
                    />

                </div>

                <div className="section-header">

                    <label
                        className="setting-item"
                        style={{ marginBottom: 0 }}
                    >

                        <span
                            style={{
                                color: "#fff",
                                marginBottom: 8,
                            }}
                        >
                            Specialization
                        </span>

                        <input
                            type="text"
                            value={specialization}
                            placeholder="Filter by specialization"
                            onChange={(event) =>
                                setSpecialization(
                                    event.target.value
                                )
                            }
                        />

                    </label>

                </div>

                {loading ? (

                    <p className="empty-state">
                        Loading professionals...
                    </p>

                ) : error ? (

                    <p className="empty-state">
                        {error}
                    </p>

                ) : (

                    <>

                        <div className="professional-grid">

                            {professionals.map((professional) => (

                                <div
                                    className="professional-card"
                                    key={professional.id}
                                >

                                    <div className="professional-avatar">
                                        {professional.full_name?.charAt(0)}
                                    </div>

                                    <h2>
                                        {professional.full_name}
                                    </h2>

                                    <p>

                                        <Stethoscope size={16} />

                                        {" "}

                                        {professional.specialization ||
                                            "Specialization pending"}

                                    </p>

                                    <p>

                                        <MapPin size={16} />

                                        {" "}

                                        {professional.location ||
                                            "Location pending"}

                                    </p>

                                    <span className="experience">

                                        {professional.experience ||
                                            "Experience pending"}

                                    </span>

                                    <div
                                        className={`status ${
                                            professional.verification_status ||
                                            "pending"
                                        }`}
                                    >

                                        {professional.verification_status ||
                                            "Pending"}

                                    </div>

                                    <div className="professional-actions">

                                        <button
                                            className="view-btn"
                                            onClick={() =>
                                                setSelectedProfessional(
                                                    professional
                                                )
                                            }
                                        >

                                            <Eye size={18} />

                                        </button>

                                        <button
                                            className="approve-btn"
                                            onClick={() =>
                                                handleVerify(
                                                    professional,
                                                    "approved"
                                                )
                                            }
                                        >

                                            <CheckCircle size={18} />

                                        </button>

                                        <button
                                            className="reject-btn"
                                            onClick={() =>
                                                handleVerify(
                                                    professional,
                                                    "rejected"
                                                )
                                            }
                                        >

                                            <XCircle size={18} />

                                        </button>

                                        <button
                                            className="approve-btn"
                                            onClick={() =>
                                                handleToggleStatus(
                                                    professional
                                                )
                                            }
                                        >

                                            <UserCog size={18} />

                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() =>
                                                handleDelete(
                                                    professional.id
                                                )
                                            }
                                        >

                                            <Trash2 size={18} />

                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                        {selectedProfessional && (

                            <div className="analytics-box">

                                <h2>
                                    {selectedProfessional.full_name}
                                </h2>

                                <p>
                                    <strong>Email:</strong>{" "}
                                    {selectedProfessional.email}
                                </p>

                                <p>
                                    <strong>Qualification:</strong>{" "}
                                    {selectedProfessional.qualification ||
                                        "Pending"}
                                </p>

                                <p>
                                    <strong>Location:</strong>{" "}
                                    {selectedProfessional.location ||
                                        "Pending"}
                                </p>

                                <p>
                                    <strong>Verification:</strong>{" "}
                                    {selectedProfessional.verification_status}
                                </p>

                                <p>
                                    <strong>Status:</strong>{" "}
                                    {selectedProfessional.is_active
                                        ? "Active"
                                        : "Inactive"}
                                </p>

                            </div>

                        )}

                    </>

                )}

            </div>

        </div>

    );

}

export default ManageProfessionals;