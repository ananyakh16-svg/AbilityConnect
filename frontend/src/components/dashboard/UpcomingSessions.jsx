import "./UpcomingSessions.css";
import {
    FaCalendarAlt,
    FaClock,
    FaMapMarkerAlt,
    FaUserMd,
} from "react-icons/fa";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";

function UpcomingSessions() {

    const navigate = useNavigate();

    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {

        try {

            // Fetch appointments of logged-in user
            const response = await api.get("/appointments/my/");

            const upcoming = response.data
                .filter(
                    (appointment) =>
                        appointment.status !== "completed" &&
                        appointment.status !== "cancelled"
                )
                .sort(
                    (a, b) =>
                        new Date(
                            `${a.appointment_date} ${a.appointment_time}`
                        ) -
                        new Date(
                            `${b.appointment_date} ${b.appointment_time}`
                        )
                );

            setAppointments(upcoming);

        } catch (error) {

            console.error("Error fetching appointments:", error);

        } finally {

            setLoading(false);

        }

    };

    return (

        <section className="sessions">

            <div className="section-header">

                <h2>Upcoming Appointments</h2>

                <button
                    onClick={() =>
                        navigate("/user/appointments")
                    }
                >
                    View All
                </button>

            </div>

            {loading ? (

                <div className="empty-session">
                    Loading appointments...
                </div>

            ) : appointments.length === 0 ? (

                <div className="empty-session">

                    <h3>No Upcoming Appointments</h3>

                    <p>
                        Book your first appointment with a healthcare professional.
                    </p>

                    <button
                        onClick={() =>
                            navigate("/search-services")
                        }
                    >
                        Find Professionals
                    </button>

                </div>

            ) : (

                <div className="sessions-list">

                    {appointments.slice(0, 3).map((appointment) => (

                        <div
                            className="session-card"
                            key={appointment.id}
                        >

                            <div className="session-info">

                                <h3>

                                    <FaUserMd />

                                    {" "}

                                    {appointment.professional_name}

                                </h3>

                                <p>

                                    {appointment.service_type === "clinic"
                                        ? "Clinic Visit"
                                        : appointment.service_type === "home"
                                        ? "Home Visit"
                                        : "Online Consultation"}

                                </p>

                                <div className="session-meta">

                                    <span>

                                        <FaCalendarAlt />

                                        {appointment.appointment_date}

                                    </span>

                                    <span>

                                        <FaClock />

                                        {appointment.appointment_time.slice(0, 5)}

                                    </span>

                                    <span>

                                        <FaMapMarkerAlt />

                                        {appointment.service_type === "clinic"
                                            ? "Clinic"
                                            : appointment.service_type === "home"
                                            ? "Home Visit"
                                            : "Online"}

                                    </span>

                                </div>

                            </div>

                            <div
                                className={`status ${appointment.status}`}
                            >

                                {appointment.status}

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </section>

    );

}

export default UpcomingSessions;