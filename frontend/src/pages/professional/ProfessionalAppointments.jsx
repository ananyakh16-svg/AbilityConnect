import "../../styles/ProfessionalAppointments.css";
import ProfessionalLayout from "../../components/professional/ProfessionalLayout";
import api from "../../api/api";
import { useEffect, useState } from "react";
import {
    Check,
    Clock3,
    FileText,
    Mail,
    UserRound,
    X,
    Home,
    Hospital,
    MapPin,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function Appointments() {
    const navigate = useNavigate();

    const [appointments, setAppointments] = useState([]);
    const [updatingId, setUpdatingId] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const response = await api.get("/appointments/professional/");

            setAppointments(response.data);
            setError("");
        } catch (error) {
            console.error(error);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            setUpdatingId(id);
            setError("");

            await api.put(`/appointments/${id}/status/`, {
                status,
            });

            fetchAppointments();
        } catch (error) {
            console.error(error);

            setError(
                error.response?.data?.error ||
                    "Unable to update this appointment."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    return (
        <ProfessionalLayout>
            <main className="professional-appointments">

                <div className="professional-appointments-heading">
                    <div>
                        <h1>Appointments</h1>
                        <p>Review and manage patient appointment requests.</p>
                    </div>

                    <span>{appointments.length} total</span>
                </div>

                {error && (
                    <p className="appointment-error">
                        {error}
                    </p>
                )}

                {appointments.length === 0 ? (
                    <p className="appointment-empty">
                        No appointments found.
                    </p>
                ) : (
                    <div className="professional-appointments-list">

                        {appointments.map((appointment) => {
                            const isUpdating =
                                updatingId === appointment.id;

                            return (
                                <article
                                    className="professional-appointment-card"
                                    key={appointment.id}
                                >

                                    <div className="appointment-patient">

                                        <div className="patient-avatar">
                                            <UserRound size={20} />
                                        </div>

                                        <div>
                                            <h2>
                                                {appointment.patient_name}
                                            </h2>

                                            <p>
                                                <Mail size={15} />
                                                {appointment.patient_email}
                                            </p>
                                        </div>

                                    </div>

                                    <div className="appointment-details">

                                        <span>
                                            <Clock3 size={16} />
                                            {appointment.appointment_date}
                                        </span>

                                        <span>
                                            {appointment.appointment_time.slice(
                                                0,
                                                5
                                            )}
                                        </span>

                                        <span
                                            className={`appointment-status ${appointment.status}`}
                                        >
                                            {appointment.status}
                                        </span>

                                    </div>

                                    {/* Service Type */}

                                    <p className="service-type">

                                        {appointment.service_type === "home" ? (
                                            <>
                                                <Home size={16} />
                                                <strong>
                                                    Home Visit
                                                </strong>
                                            </>
                                        ) : (
                                            <>
                                                <Hospital size={16} />
                                                <strong>
                                                    Clinic Visit
                                                </strong>
                                            </>
                                        )}

                                    </p>

                                    {/* Home Address */}

                                    {appointment.service_type === "home" &&
                                        appointment.home_address && (
                                            <div className="home-address-display">

                                                <MapPin size={16} />

                                                <span>
                                                    {appointment.home_address}
                                                </span>

                                            </div>
                                        )}

                                    {appointment.reason && (
                                        <p className="appointment-reason">
                                            {appointment.reason}
                                        </p>
                                    )}

                                    {appointment.status === "pending" && (

                                        <div className="appointment-actions">

                                            <button
                                                type="button"
                                                className="accept-appointment"
                                                disabled={isUpdating}
                                                onClick={() =>
                                                    updateStatus(
                                                        appointment.id,
                                                        "accepted"
                                                    )
                                                }
                                            >
                                                <Check size={17} />
                                                {isUpdating
                                                    ? "Updating..."
                                                    : "Accept"}
                                            </button>

                                            <button
                                                type="button"
                                                className="reject-appointment"
                                                disabled={isUpdating}
                                                onClick={() =>
                                                    updateStatus(
                                                        appointment.id,
                                                        "rejected"
                                                    )
                                                }
                                            >
                                                <X size={17} />
                                                Reject
                                            </button>

                                        </div>

                                    )}

                                    {appointment.status === "accepted" && (

                                        <div className="appointment-actions">

                                            <button
                                                type="button"
                                                className="complete-appointment"
                                                disabled={isUpdating}
                                                onClick={() =>
                                                    updateStatus(
                                                        appointment.id,
                                                        "completed"
                                                    )
                                                }
                                            >
                                                <Check size={17} />
                                                {isUpdating
                                                    ? "Updating..."
                                                    : "Mark Completed"}
                                            </button>

                                        </div>

                                    )}

                                    {appointment.status === "completed" && (

                                        <div className="appointment-actions">

                                            <button
                                                type="button"
                                                className="therapy-note-action"
                                                onClick={() =>
                                                    navigate(
                                                        `/professional/appointments/${appointment.id}/therapy-note`
                                                    )
                                                }
                                            >
                                                <FileText size={17} />
                                                Add Therapy Note
                                            </button>

                                        </div>

                                    )}

                                </article>
                            );
                        })}

                    </div>
                )}
            </main>
        </ProfessionalLayout>
    );
}

export default Appointments;