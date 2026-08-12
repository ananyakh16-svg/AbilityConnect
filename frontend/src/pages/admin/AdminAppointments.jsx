import { useEffect, useState } from "react";
import { Search, Eye, XCircle, Home, Building2 } from "lucide-react";
import "../../styles/Admin.css";
import AdminSidebar from "../../components/admin/AdminSidebar";
import api from "../../api/api";

function AdminAppointments() {
    const [appointments, setAppointments] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const timer = setTimeout(() => {
            loadAppointments();
        }, 300);

        return () => clearTimeout(timer);
    }, [search, status]);

    const loadAppointments = async () => {
        try {
            setLoading(true);

            const response = await api.get("/admin/appointments/", {
                params: {
                    search,
                    status,
                },
            });

            setAppointments(response.data || []);
            setError("");
        } catch (err) {
            console.error(err);
            setError("Unable to load appointments.");
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = async (appointmentId) => {
        try {
            const response = await api.patch(
                `/admin/appointments/${appointmentId}/`,
                {
                    status: "cancelled",
                }
            );

            setAppointments((current) =>
                current.map((item) =>
                    item.id === appointmentId
                        ? {
                              ...item,
                              status: response.data.status,
                          }
                        : item
                )
            );

            if (
                selectedAppointment &&
                selectedAppointment.id === appointmentId
            ) {
                setSelectedAppointment({
                    ...selectedAppointment,
                    status: response.data.status,
                });
            }
        } catch (err) {
            console.error(err);
            setError("Unable to cancel appointment.");
        }
    };

    return (
        <div className="dashboard">
            <AdminSidebar />

            <div className="main-content">

                <h1 className="admin-title">
                    Appointment Management
                </h1>

                <div className="admin-search">
                    <Search size={18} />

                    <input
                        placeholder="Search patient or professional..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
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
                            Status
                        </span>

                        <select
                            value={status}
                            onChange={(e) =>
                                setStatus(e.target.value)
                            }
                        >
                            <option value="">All</option>
                            <option value="pending">Pending</option>
                            <option value="accepted">Accepted</option>
                            <option value="rejected">Rejected</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                    </label>
                </div>

                {loading ? (
                    <p className="empty-state">
                        Loading appointments...
                    </p>
                ) : error ? (
                    <p className="empty-state">{error}</p>
                ) : (
                    <>
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Patient</th>
                                    <th>Professional</th>
                                    <th>Service</th>
                                    <th>Date</th>
                                    <th>Time</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {appointments.map((item) => (
                                    <tr key={item.id}>
                                        <td>{item.patient}</td>

                                        <td>{item.professional}</td>

                                        <td>
                                            {item.service_type ===
                                            "home" ? (
                                                <span>
                                                    <Home size={15} /> Home
                                                    Visit
                                                </span>
                                            ) : (
                                                <span>
                                                    <Building2 size={15} />{" "}
                                                    Clinic
                                                </span>
                                            )}
                                        </td>

                                        <td>
                                            {item.appointment_date}
                                        </td>

                                        <td>
                                            {item.appointment_time}
                                        </td>

                                        <td>
                                            <span
                                                className={`status ${item.status}`}
                                            >
                                                {item.status}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="view-btn"
                                                onClick={() =>
                                                    setSelectedAppointment(
                                                        item
                                                    )
                                                }
                                            >
                                                <Eye size={18} />
                                            </button>

                                            {item.status !==
                                                "cancelled" && (
                                                <button
                                                    className="delete-btn"
                                                    onClick={() =>
                                                        handleCancel(
                                                            item.id
                                                        )
                                                    }
                                                >
                                                    <XCircle size={18} />
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {selectedAppointment && (
                            <div className="analytics-box">

                                <h2>Appointment Details</h2>

                                <p>
                                    <strong>Patient:</strong>{" "}
                                    {selectedAppointment.patient}
                                </p>

                                <p>
                                    <strong>Professional:</strong>{" "}
                                    {selectedAppointment.professional}
                                </p>

                                <p>
                                    <strong>Date:</strong>{" "}
                                    {selectedAppointment.appointment_date}
                                </p>

                                <p>
                                    <strong>Time:</strong>{" "}
                                    {selectedAppointment.appointment_time}
                                </p>

                                <p>
                                    <strong>Status:</strong>{" "}
                                    {selectedAppointment.status}
                                </p>

                                <p>
                                    <strong>Service Type:</strong>{" "}
                                    {selectedAppointment.service_type ===
                                    "home"
                                        ? "Home Visit"
                                        : "Clinic Visit"}
                                </p>

                                {selectedAppointment.service_type ===
                                    "home" && (
                                    <p>
                                        <strong>
                                            Home Address:
                                        </strong>{" "}
                                        {selectedAppointment.home_address ||
                                            "Not provided"}
                                    </p>
                                )}

                                <p>
                                    <strong>Reason:</strong>{" "}
                                    {selectedAppointment.reason ||
                                        "No reason provided"}
                                </p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

export default AdminAppointments;