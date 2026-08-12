import { useEffect, useState } from "react";
import api from "../../api/api";
import ProfessionalLayout from "../../components/professional/ProfessionalLayout";

function ProfessionalDashboard() {

    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // ==========================================
    // FETCH REAL APPOINTMENTS
    // ==========================================

    const fetchAppointments = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get(
                "/appointments/professional/"
            );

            setAppointments(response.data);

        } catch (error) {

            console.error(
                "Error fetching professional appointments:",
                error
            );

            setError(
                "Unable to load dashboard data."
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchAppointments();

    }, []);


    // ==========================================
    // TODAY'S DATE
    // ==========================================

    const today = new Date();

    const todayString =
        today.getFullYear() +
        "-" +
        String(today.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(today.getDate()).padStart(2, "0");


    // ==========================================
    // TODAY'S APPOINTMENTS
    // ==========================================

    const todaysAppointments =
        appointments.filter(
            (appointment) =>
                appointment.appointment_date === todayString
        );


    // ==========================================
    // PENDING REQUESTS
    // ==========================================

    const pendingAppointments =
        appointments.filter(
            (appointment) =>
                appointment.status === "pending"
        );


    // ==========================================
    // UNIQUE PATIENTS
    // ==========================================

    const uniquePatientIds = new Set(
        appointments.map(
            (appointment) =>
                appointment.patient
        )
    );

    const totalPatients =
        uniquePatientIds.size;


    // ==========================================
    // UPCOMING APPOINTMENTS
    // ==========================================

    const upcomingAppointments =
        [...appointments]
            .filter((appointment) => {

                const appointmentDateTime =
                    new Date(
                        `${appointment.appointment_date}T${appointment.appointment_time}`
                    );

                return (
                    appointmentDateTime >= today &&
                    appointment.status !== "cancelled" &&
                    appointment.status !== "rejected"
                );

            })
            .sort((a, b) => {

                const dateA =
                    new Date(
                        `${a.appointment_date}T${a.appointment_time}`
                    );

                const dateB =
                    new Date(
                        `${b.appointment_date}T${b.appointment_time}`
                    );

                return dateA - dateB;

            })
            .slice(0, 5);


    // ==========================================
    // FORMAT DATE
    // ==========================================

    const formatDate = (date) => {

        if (!date) return "";

        return new Date(
            `${date}T00:00:00`
        ).toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric",
            }
        );

    };


    // ==========================================
    // FORMAT TIME
    // ==========================================

    const formatTime = (time) => {

        if (!time) return "";

        const [hours, minutes] =
            time.split(":");

        const date = new Date();

        date.setHours(
            Number(hours),
            Number(minutes)
        );

        return date.toLocaleTimeString(
            "en-IN",
            {
                hour: "numeric",
                minute: "2-digit",
            }
        );

    };


    // ==========================================
    // SERVICE NAME
    // ==========================================

    const getServiceName = (type) => {

        const services = {

            clinic: "Clinic Visit",

            home: "Home Visit",

            online: "Online Consultation",

        };

        return services[type] || type;

    };


    // ==========================================
    // STATUS
    // ==========================================

    const getStatusClass = (status) => {

        return `appointment-status ${status}`;

    };


    // ==========================================
    // RENDER
    // ==========================================

    return (

        <ProfessionalLayout>

            {/* ==================================
                HEADER
            ================================== */}

            <div className="professional-dashboard-header">

                <h1 className="admin-title">
                    Welcome Back 👋
                </h1>

                <p>
                    Here's an overview of your appointments.
                </p>

            </div>


            {/* ==================================
                ERROR
            ================================== */}

            {error && (

                <div className="dashboard-error">
                    {error}
                </div>

            )}


            {/* ==================================
                STATISTICS
            ================================== */}

            <div className="admin-card-grid">

                <div className="admin-card">

                    <h3>
                        Today's Appointments
                    </h3>

                    <h1>
                        {loading
                            ? "..."
                            : todaysAppointments.length}
                    </h1>

                </div>


                <div className="admin-card">

                    <h3>
                        Total Patients
                    </h3>

                    <h1>
                        {loading
                            ? "..."
                            : totalPatients}
                    </h1>

                </div>


                <div className="admin-card">

                    <h3>
                        Pending Requests
                    </h3>

                    <h1>
                        {loading
                            ? "..."
                            : pendingAppointments.length}
                    </h1>

                </div>


                <div className="admin-card">

                    <h3>
                        Reviews
                    </h3>

                    <h1>
                        —
                    </h1>

                    <small>
                        Reviews are not available yet.
                    </small>

                </div>

            </div>


            {/* ==================================
                UPCOMING APPOINTMENTS
            ================================== */}

            <div className="professional-dashboard-section">

                <div className="professional-section-header">

                    <h2>
                        Upcoming Appointments
                    </h2>

                    <p>
                        Your next scheduled appointments
                    </p>

                </div>


                {loading ? (

                    <div className="professional-empty-state">

                        Loading appointments...

                    </div>

                ) : upcomingAppointments.length === 0 ? (

                    <div className="professional-empty-state">

                        <h3>
                            No upcoming appointments
                        </h3>

                        <p>
                            You don't have any upcoming appointments.
                        </p>

                    </div>

                ) : (

                    <div className="professional-appointments-list">

                        {upcomingAppointments.map(
                            (appointment) => (

                                <div
                                    className="professional-appointment-card"
                                    key={appointment.id}
                                >

                                    {/* PATIENT */}

                                    <div className="appointment-patient">

                                        <h3>
                                            {appointment.patient_name}
                                        </h3>

                                        <span>
                                            {getServiceName(
                                                appointment.service_type
                                            )}
                                        </span>

                                    </div>


                                    {/* DETAILS */}

                                    <div className="appointment-details">

                                        <div>

                                            <strong>
                                                Date
                                            </strong>

                                            <span>
                                                {formatDate(
                                                    appointment.appointment_date
                                                )}
                                            </span>

                                        </div>


                                        <div>

                                            <strong>
                                                Time
                                            </strong>

                                            <span>
                                                {formatTime(
                                                    appointment.appointment_time
                                                )}
                                            </span>

                                        </div>


                                        <div>

                                            <strong>
                                                Reason
                                            </strong>

                                            <span>
                                                {appointment.reason ||
                                                    "No reason provided"}
                                            </span>

                                        </div>

                                    </div>


                                    {/* STATUS */}

                                    <span
                                        className={getStatusClass(
                                            appointment.status
                                        )}
                                    >
                                        {appointment.status}
                                    </span>

                                </div>

                            )
                        )}

                    </div>

                )}

            </div>


            {/* ==================================
                TODAY'S PATIENT ACTIVITY
            ================================== */}

            <div className="professional-dashboard-section">

                <div className="professional-section-header">

                    <h2>
                        Today's Patient Activity
                    </h2>

                    <p>
                        Appointments scheduled for today
                    </p>

                </div>


                {loading ? (

                    <div className="professional-empty-state">
                        Loading...
                    </div>

                ) : todaysAppointments.length === 0 ? (

                    <div className="professional-empty-state">

                        <h3>
                            No appointments today
                        </h3>

                        <p>
                            You have no appointments scheduled for today.
                        </p>

                    </div>

                ) : (

                    <div className="professional-today-list">

                        {todaysAppointments.map(
                            (appointment) => (

                                <div
                                    className="professional-today-item"
                                    key={appointment.id}
                                >

                                    <div>

                                        <h3>
                                            {appointment.patient_name}
                                        </h3>

                                        <span>
                                            {getServiceName(
                                                appointment.service_type
                                            )}
                                        </span>

                                    </div>


                                    <strong>
                                        {formatTime(
                                            appointment.appointment_time
                                        )}
                                    </strong>


                                    <span
                                        className={getStatusClass(
                                            appointment.status
                                        )}
                                    >
                                        {appointment.status}
                                    </span>

                                </div>

                            )
                        )}

                    </div>

                )}

            </div>

        </ProfessionalLayout>

    );

}

export default ProfessionalDashboard;