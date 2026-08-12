import { useEffect, useState } from "react";
import { CheckCircle, XCircle, FileText, Search } from "lucide-react";
import "../../styles/Admin.css";
import AdminSidebar from "../../components/admin/AdminSidebar";
import api from "../../api/api";

function Verification() {
    const [professionals, setProfessionals] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("pending");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const timer = setTimeout(() => {
            const loadProfessionals = async () => {
                try {
                    const response = await api.get("/admin/verification/", { params: { search, status } });
                    setProfessionals(response.data || []);
                    setError("");
                } catch (err) {
                    setError("Unable to load professional verification records.");
                } finally {
                    setLoading(false);
                }
            };

            loadProfessionals();
        }, 300);

        return () => clearTimeout(timer);
    }, [search, status]);

    const handleAction = async (professional, newStatus) => {
        try {
            const response = await api.patch(`/admin/professionals/${professional.id}/`, { verification_status: newStatus });
            setProfessionals((current) => current.map((item) => (item.id === professional.id ? { ...item, verification_status: response.data.verification_status } : item)));
        } catch (err) {
            setError("Unable to update verification.");
        }
    };

    return (
        <div className="dashboard">
            <AdminSidebar />
            <div className="main-content">
                <h1 className="admin-title">Professional Verification</h1>

                <div className="admin-search">
                    <Search size={18} />
                    <input
                        placeholder="Search professionals"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </div>

                <div className="section-header">
                    <label className="setting-item" style={{ marginBottom: 0 }}>
                        <span style={{ color: "#fff", marginBottom: 8 }}>Filter</span>
                        <select value={status} onChange={(event) => setStatus(event.target.value)}>
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                            <option value="">All</option>
                        </select>
                    </label>
                </div>

                {loading ? (
                    <p className="empty-state">Loading verification items...</p>
                ) : error ? (
                    <p className="empty-state">{error}</p>
                ) : (
                    <div className="verification-grid">
                        {professionals.map((professional) => (
                            <div className="verification-card" key={professional.id}>
                                <div className="professional-avatar">{professional.full_name.charAt(0)}</div>
                                <h2>{professional.full_name}</h2>
                                <p><strong>Specialization:</strong> {professional.specialization || "Pending"}</p>
                                <p><strong>Qualification:</strong> {professional.qualification || "Pending"}</p>
                                <p><strong>Experience:</strong> {professional.experience || "Pending"}</p>
                                <p><strong>Location:</strong> {professional.location || "Pending"}</p>
                                <p><strong>Email:</strong> {professional.email}</p>
                                <p><strong>Phone:</strong> {professional.phone}</p>

                                <button className="document-btn">
                                    <FileText size={18} />
                                    View Documents
                                </button>

                                <div className="verification-actions">
                                    <button className="approve-btn" onClick={() => handleAction(professional, "approved")}>
                                        <CheckCircle size={18} />
                                        Approve
                                    </button>
                                    <button className="reject-btn" onClick={() => handleAction(professional, "rejected")}>
                                        <XCircle size={18} />
                                        Reject
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Verification;