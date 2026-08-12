import "../../styles/MyAppointments.css";

import Sidebar from "../../components/dashboard/Sidebar";
import Topbar from "../../components/dashboard/Topbar";
import api from "../../api/api";

import { useEffect, useState } from "react";
import {
    FileText,
    Home,
    Hospital,
    MapPin,
    CalendarDays,
    Clock3,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function Appointments() {

    const navigate = useNavigate();

    const [appointments, setAppointments] = useState([]);

    useEffect(() => {

        fetchAppointments();

    }, []);

    const fetchAppointments = async () => {

        try {

            const response = await api.get(
                "/appointments/my/"
            );

            setAppointments(response.data);

        } catch (error) {

            console.error(error);

        }

    };

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="main-content">

                <Topbar />

                <div className="appointments-page">

                    <h1>My Appointments</h1>

                    {
                        appointments.length === 0 ?

                            (

                                <p>
                                    No appointments booked yet.
                                </p>

                            )

                            :

                            (

                                appointments.map((appointment) => (

                                    <div
                                        className="appointment-card"
                                        key={appointment.id}
                                    >

                                        <h2>
                                            {appointment.professional_name}
                                        </h2>

                                        <p>
                                            <CalendarDays size={16} />
                                            <strong>Date:</strong>
                                            {" "}
                                            {appointment.appointment_date}
                                        </p>

                                        <p>
                                            <Clock3 size={16} />
                                            <strong>Time:</strong>
                                            {" "}
                                            {appointment.appointment_time.slice(0, 5)}
                                        </p>

                                        <p className="service-type">

                                            {
                                                appointment.service_type === "home" ?

                                                    (
                                                        <>
                                                            <Home size={16} />
                                                            <strong>Home Visit</strong>
                                                        </>
                                                    )

                                                    :

                                                    (
                                                        <>
                                                            <Hospital size={16} />
                                                            <strong>Clinic Visit</strong>
                                                        </>
                                                    )

                                            }

                                        </p>

                                        {

                                            appointment.service_type === "home" &&
                                            appointment.home_address &&

                                            (

                                                <p className="home-address">

                                                    <MapPin size={16} />

                                                    <strong>Address:</strong>

                                                    {" "}

                                                    {appointment.home_address}

                                                </p>

                                            )

                                        }

                                        <p>

                                            <strong>Reason:</strong>

                                            {" "}

                                            {appointment.reason || "Not provided"}

                                        </p>

                                        <p>

                                            <strong>Status:</strong>

                                            <span
                                                className={`status ${appointment.status}`}
                                            >
                                                {appointment.status}
                                            </span>

                                        </p>

                                        {

                                            appointment.status === "completed" &&

                                            (

                                                <button
                                                    type="button"
                                                    className="view-therapy-note"
                                                    onClick={() =>
                                                        navigate(
                                                            `/user/appointments/${appointment.id}/therapy-note`
                                                        )
                                                    }
                                                >

                                                    <FileText size={16} />

                                                    View Therapy Note

                                                </button>

                                            )

                                        }

                                    </div>

                                ))

                            )

                    }

                </div>

            </div>

        </div>

    );

}

export default Appointments;