import { useEffect, useState } from "react";
import { ArrowLeft, FileText } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../../api/api";
import Sidebar from "../../components/dashboard/Sidebar";
import Topbar from "../../components/dashboard/Topbar";
import "../../styles/TherapyNote.css";

function UserTherapyNote() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [note, setNote] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchNote = async () => {
            try {
                const response = await api.get(`/therapy-notes/appointments/${id}/`);
                setNote(response.data);
            } catch (requestError) {
                setError(requestError.response?.data?.error || "Unable to load the therapy note.");
            } finally {
                setLoading(false);
            }
        };

        fetchNote();
    }, [id]);

    return (
        <div className="dashboard">
            <Sidebar />
            <div className="main-content">
                <Topbar />
                <main className="therapy-note-page">
                    <button type="button" className="therapy-back" onClick={() => navigate("/user/appointments")}>
                        <ArrowLeft size={17} />My Appointments
                    </button>
                    <section className="therapy-note-panel therapy-note-readonly">
                        <div className="therapy-note-heading">
                            <div className="therapy-note-icon"><FileText size={23} /></div>
                            <div>
                                <h1>Therapy Note</h1>
                                <p>Appointment #{id}</p>
                            </div>
                        </div>

                        {loading && <p className="therapy-note-state">Loading note...</p>}
                        {!loading && error && <p className="therapy-note-error">{error}</p>}
                        {!loading && note && <p className="therapy-note-content">{note.notes}</p>}
                    </section>
                </main>
            </div>
        </div>
    );
}

export default UserTherapyNote;
