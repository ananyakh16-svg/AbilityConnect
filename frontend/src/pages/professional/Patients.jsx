import { useEffect, useState } from "react";
import api from "../../api/api";

import "../../styles/Admin.css";
import ProfessionalLayout from "../../components/professional/ProfessionalLayout";

import { Eye, FileText, X } from "lucide-react";

function Patients() {

    const [patients, setPatients] = useState([]);
    const [appointments, setAppointments] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedPatient, setSelectedPatient] = useState(null);
    const [showProfile, setShowProfile] = useState(false);
    const [showHistory, setShowHistory] = useState(false);


    // ==========================================
    // FETCH PROFESSIONAL'S APPOINTMENTS
    // ==========================================

    const fetchPatients = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get(
                "/appointments/professional/"
            );

            const appointmentData = response.data;

            setAppointments(appointmentData);


            // ==========================================
            // CREATE UNIQUE PATIENT LIST
            // ==========================================

            const patientMap = new Map();

            appointmentData.forEach((appointment) => {

                const patientId = appointment.patient;

                if (!patientId) {
                    return;
                }

                if (!patientMap.has(patientId)) {

                    patientMap.set(
                        patientId,
                        {
                            id: patientId,

                            name:
                                appointment.patient_name ||
                                "Unknown Patient",

                            phone:
                                appointment.patient_phone ||
                                "Not provided",

                            email:
                                appointment.patient_email ||
                                "Not provided",

                            lastVisit:
                                appointment.appointment_date ||
                                "",

                            serviceType:
                                appointment.service_type ||
                                "clinic",

                            status:
                                appointment.status ||
                                "pending",

                            reason:
                                appointment.reason ||
                                "",
                        }
                    );

                }

            });

            setPatients(
                Array.from(patientMap.values())
            );

        } catch (error) {

            console.error(
                "Error fetching professional patients:",
                error
            );

            setError(
                "Unable to load your patients."
            );

        } finally {

            setLoading(false);

        }

    };


    // ==========================================
    // LOAD DATA
    // ==========================================

    useEffect(() => {

        fetchPatients();

    }, []);


    // ==========================================
    // FORMAT DATE
    // ==========================================

    const formatDate = (date) => {

        if (!date) {
            return "No date";
        }

        return new Date(
            `${date}T00:00:00`
        ).toLocaleDateString(
            "en-GB",
            {
                day: "2-digit",
                month: "short",
                year: "numeric",
            }
        );

    };


    // ==========================================
    // FORMAT SERVICE TYPE
    // ==========================================

    const formatServiceType = (serviceType) => {

        const services = {

            clinic: "Clinic Visit",

            home: "Home Visit",

            online: "Online Consultation",

        };

        return (
            services[serviceType] ||
            serviceType ||
            "Not specified"
        );

    };


    // ==========================================
    // FORMAT STATUS
    // ==========================================

    const formatStatus = (status) => {

        if (!status) {
            return "Unknown";
        }

        return (
            status.charAt(0).toUpperCase() +
            status.slice(1)
        );

    };


    // ==========================================
    // OPEN PATIENT PROFILE
    // ==========================================

    const handleViewPatient = (patient) => {

        setSelectedPatient(patient);

        setShowProfile(true);

        setShowHistory(false);

    };


    // ==========================================
    // OPEN PATIENT HISTORY
    // ==========================================

    const handleViewHistory = (patient) => {

        setSelectedPatient(patient);

        setShowHistory(true);

        setShowProfile(false);

    };


    // ==========================================
    // CLOSE MODAL
    // ==========================================

    const closeModal = () => {

        setSelectedPatient(null);

        setShowProfile(false);

        setShowHistory(false);

    };


    // ==========================================
    // GET PATIENT APPOINTMENTS
    // ==========================================

    const getPatientHistory = () => {

        if (!selectedPatient) {
            return [];
        }

        return appointments.filter(
            (appointment) =>
                appointment.patient === selectedPatient.id
        );

    };


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (

            <ProfessionalLayout>

                <h1 className="admin-title">
                    My Patients
                </h1>

                <div className="dashboard-section">

                    <p style={{ color: "#CBD5E1" }}>
                        Loading patients...
                    </p>

                </div>

            </ProfessionalLayout>

        );

    }


    // ==========================================
    // PAGE
    // ==========================================

    return (

        <ProfessionalLayout>

            <h1 className="admin-title">
                My Patients
            </h1>


            {/* ==================================
                ERROR
            ================================== */}

            {error && (

                <div className="dashboard-error">

                    {error}

                </div>

            )}


            {/* ==================================
                NO PATIENTS
            ================================== */}

            {!error && patients.length === 0 && (

                <div className="dashboard-section">

                    <div className="professional-empty-state">

                        <h3>
                            No patients yet
                        </h3>

                        <p>
                            Patients will appear here once
                            they book an appointment with you.
                        </p>

                    </div>

                </div>

            )}


            {/* ==================================
                PATIENT TABLE
            ================================== */}

            {patients.length > 0 && (

                <table className="admin-table">

                    <thead>

                        <tr>

                            <th>
                                Name
                            </th>

                            <th>
                                Phone
                            </th>

                            <th>
                                Last Visit
                            </th>

                            <th>
                                Service
                            </th>

                            <th>
                                Actions
                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {patients.map((patient) => (

                            <tr key={patient.id}>

                                <td>
                                    {patient.name}
                                </td>


                                <td>
                                    {patient.phone}
                                </td>


                                <td>
                                    {formatDate(
                                        patient.lastVisit
                                    )}
                                </td>


                                <td>
                                    {formatServiceType(
                                        patient.serviceType
                                    )}
                                </td>


                                <td>

                                    {/* VIEW PATIENT */}

                                    <button
                                        className="view-btn"
                                        title="View Patient"
                                        onClick={() =>
                                            handleViewPatient(
                                                patient
                                            )
                                        }
                                    >

                                        <Eye size={18} />

                                    </button>


                                    {/* PATIENT HISTORY */}

                                    <button
                                        className="approve-btn"
                                        title="View Patient History"
                                        onClick={() =>
                                            handleViewHistory(
                                                patient
                                            )
                                        }
                                    >

                                        <FileText size={18} />

                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            )}


            {/* ==================================
                PATIENT PROFILE MODAL
            ================================== */}

            {showProfile && selectedPatient && (

                <div
                    className="patient-modal-overlay"
                    onClick={closeModal}
                >

                    <div
                        className="patient-modal"
                        onClick={(e) =>
                            e.stopPropagation()
                        }
                    >

                        <div className="patient-modal-header">

                            <div>

                                <h2>
                                    Patient Details
                                </h2>

                                <p>
                                    {selectedPatient.name}
                                </p>

                            </div>


                            <button
                                className="patient-modal-close"
                                onClick={closeModal}
                            >

                                <X size={20} />

                            </button>

                        </div>


                        <div className="patient-details-grid">

                            <div className="patient-detail">

                                <span>
                                    Name
                                </span>

                                <strong>
                                    {selectedPatient.name}
                                </strong>

                            </div>


                            <div className="patient-detail">

                                <span>
                                    Phone
                                </span>

                                <strong>
                                    {selectedPatient.phone}
                                </strong>

                            </div>


                            <div className="patient-detail">

                                <span>
                                    Email
                                </span>

                                <strong>
                                    {selectedPatient.email}
                                </strong>

                            </div>


                            <div className="patient-detail">

                                <span>
                                    Latest Service
                                </span>

                                <strong>
                                    {formatServiceType(
                                        selectedPatient.serviceType
                                    )}
                                </strong>

                            </div>


                            <div className="patient-detail">

                                <span>
                                    Latest Visit
                                </span>

                                <strong>
                                    {formatDate(
                                        selectedPatient.lastVisit
                                    )}
                                </strong>

                            </div>


                            <div className="patient-detail">

                                <span>
                                    Latest Status
                                </span>

                                <strong>
                                    {formatStatus(
                                        selectedPatient.status
                                    )}
                                </strong>

                            </div>

                        </div>


                        {selectedPatient.reason && (

                            <div className="patient-reason">

                                <span>
                                    Latest Appointment Reason
                                </span>

                                <p>
                                    {selectedPatient.reason}
                                </p>

                            </div>

                        )}

                    </div>

                </div>

            )}


            {/* ==================================
                PATIENT HISTORY MODAL
            ================================== */}

            {showHistory && selectedPatient && (

                <div
                    className="patient-modal-overlay"
                    onClick={closeModal}
                >

                    <div
                        className="patient-modal patient-history-modal"
                        onClick={(e) =>
                            e.stopPropagation()
                        }
                    >

                        <div className="patient-modal-header">

                            <div>

                                <h2>
                                    Appointment History
                                </h2>

                                <p>
                                    {selectedPatient.name}
                                </p>

                            </div>


                            <button
                                className="patient-modal-close"
                                onClick={closeModal}
                            >

                                <X size={20} />

                            </button>

                        </div>


                        <div className="patient-history-list">

                            {getPatientHistory().length === 0 ? (

                                <div className="professional-empty-state">

                                    No appointment history found.

                                </div>

                            ) : (

                                getPatientHistory().map(
                                    (appointment) => (

                                        <div
                                            className="patient-history-item"
                                            key={appointment.id}
                                        >

                                            <div>

                                                <h3>
                                                    {formatServiceType(
                                                        appointment.service_type
                                                    )}
                                                </h3>

                                                <p>
                                                    {appointment.reason ||
                                                        "No reason provided"}
                                                </p>

                                            </div>


                                            <div className="patient-history-date">

                                                <strong>
                                                    {formatDate(
                                                        appointment.appointment_date
                                                    )}
                                                </strong>

                                                <span>
                                                    {formatStatus(
                                                        appointment.status
                                                    )}
                                                </span>

                                            </div>

                                        </div>

                                    )
                                )

                            )}

                        </div>

                    </div>

                </div>

            )}

        </ProfessionalLayout>

    );

}

export default Patients;