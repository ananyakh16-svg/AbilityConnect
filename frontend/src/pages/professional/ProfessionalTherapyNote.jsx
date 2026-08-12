import { useEffect, useState } from "react";
import { ArrowLeft, Eye, FileText, Save } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../../api/api";
import ProfessionalLayout from "../../components/professional/ProfessionalLayout";
import "../../styles/TherapyNote.css";

const emptyNote = {
    notes: "", diagnosis: "", symptoms: "", session_summary: "",
    treatment_provided: "", prescription: "", home_exercises: "",
    lifestyle_advice: "", follow_up_instructions: "",
    next_appointment_date: "", therapist_remarks: "",
};

function ProfessionalTherapyNote() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [note, setNote] = useState(emptyNote);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [saved, setSaved] = useState(false);
    const [preview, setPreview] = useState(false);
    const [readyForAutosave, setReadyForAutosave] = useState(false);

    useEffect(() => {
        const fetchNote = async () => {
            try {
                const response = await api.get(`/therapy-notes/appointments/${id}/`);
                setNote({ ...emptyNote, ...response.data });
            } catch (requestError) {
                if (requestError.response?.status !== 404) {
                    setError(requestError.response?.data?.error || "Unable to load the therapy note.");
                }
            } finally {
                setLoading(false);
                setReadyForAutosave(true);
            }
        };

        fetchNote();
    }, [id]);

    const saveNote = async (isAutomatic = false) => {
        if (!note.notes.trim() && !note.session_summary.trim()) {
            if (!isAutomatic) {
                setError("Enter a session summary or therapist remarks before saving.");
            }
            return;
        }

        try {
            setSaving(true);
            setError("");
            setSaved(false);
            await api.put(`/therapy-notes/appointments/${id}/`, {
                ...note,
                notes: note.session_summary || note.notes || "Clinical session note",
            });
            setSaved(true);
        } catch (requestError) {
            setError(requestError.response?.data?.error || "Unable to save the therapy note.");
        } finally {
            setSaving(false);
        }
    };

    useEffect(() => {
        if (!readyForAutosave || loading) return undefined;
        const timer = setTimeout(() => saveNote(true), 1500);
        return () => clearTimeout(timer);
    }, [note, readyForAutosave, loading]);

    return (
        <ProfessionalLayout>
            <main className="therapy-note-page">
                <button type="button" className="therapy-back" onClick={() => navigate("/professional/appointments")}>
                    <ArrowLeft size={17} />Appointments
                </button>
                <section className="therapy-note-panel">
                    <div className="therapy-note-heading">
                        <div className="therapy-note-icon"><FileText size={23} /></div>
                        <div>
                            <h1>Therapy Note</h1>
                            <p>Appointment #{id}</p>
                        </div>
                    </div>

                    {loading ? (
                        <p className="therapy-note-state">Loading note...</p>
                    ) : (
                        <>
                            {error && <p className="therapy-note-error">{error}</p>}
                            {saved && <p className="therapy-note-success">Therapy note saved.</p>}
                            <div className="therapy-note-form-grid">
                                <label>Diagnosis<input value={note.diagnosis} onChange={(event) => setNote({ ...note, diagnosis: event.target.value })} /></label>
                                <label>Next appointment date<input type="date" value={note.next_appointment_date || ""} onChange={(event) => setNote({ ...note, next_appointment_date: event.target.value })} /></label>
                            </div>
                            {[
                                ["symptoms", "Symptoms"], ["session_summary", "Session summary"],
                                ["treatment_provided", "Treatment provided"], ["prescription", "Prescription"],
                                ["home_exercises", "Home exercises"], ["lifestyle_advice", "Lifestyle advice"],
                                ["follow_up_instructions", "Follow-up instructions"], ["therapist_remarks", "Therapist remarks"],
                            ].map(([field, label]) => (
                                <label key={field} htmlFor={field}>{label}
                                    <textarea id={field} value={note[field]} onChange={(event) => setNote({ ...note, [field]: event.target.value })} rows={field === "session_summary" ? 5 : 3} />
                                </label>
                            ))}
                            <div className="therapy-note-counter">{note.session_summary.length} characters in session summary</div>
                            <div className="therapy-note-actions">
                                <button type="button" className="therapy-preview" onClick={() => setPreview(!preview)}><Eye size={17} />{preview ? "Edit" : "Preview"}</button>
                                <button type="button" className="therapy-save" disabled={saving} onClick={() => saveNote()}><Save size={17} />{saving ? "Saving..." : "Save Therapy Note"}</button>
                            </div>
                            {preview && <div className="therapy-note-preview"><h2>{note.diagnosis || "Therapy session"}</h2><p>{note.session_summary || note.notes || "No summary entered."}</p><p>{note.follow_up_instructions}</p></div>}
                        </>
                    )}
                </section>
            </main>
        </ProfessionalLayout>
    );
}

export default ProfessionalTherapyNote;
