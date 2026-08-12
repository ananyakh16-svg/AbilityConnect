import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Admin.css";
import api from "../../api/api";
import AdminLayout from "./AdminLayout";

function AdminDashboard() {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        total_users: 0,
        total_professionals: 0,
        pending_verifications: 0,
        total_appointments: 0,
        total_therapy_notes: 0,
        total_reviews: 0,
        recent_activity: [],
        notifications: [],
    });
    const [pendingProfessionals, setPendingProfessionals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                const [dashboardRes, verificationRes] = await Promise.all([
                    api.get("/admin/dashboard/"),
                    api.get("/admin/verification/", { params: { status: "pending" } }),
                ]);
                setStats(dashboardRes.data);
                setPendingProfessionals(verificationRes.data || []);
            } catch (err) {
                setError("Unable to load dashboard data right now.");
            } finally {
                setLoading(false);
            }
        };

        loadDashboard();
    }, []);

    const cards = [
        { title: "Total Users", value: stats.total_users },
        { title: "Total Professionals", value: stats.total_professionals },
        { title: "Pending Verification", value: stats.pending_verifications },
        { title: "Total Appointments", value: stats.total_appointments },
        { title: "Total Therapy Notes", value: stats.total_therapy_notes },
        { title: "Total Reviews", value: stats.total_reviews },
    ];

    return (
        <AdminLayout>
            <h1 className="admin-title">Welcome Admin 👋</h1>

            {loading ? (
                <p className="empty-state">Loading dashboard...</p>
            ) : error ? (
                <p className="empty-state">{error}</p>
            ) : (
                <>
                    <div className="admin-card-grid">
                        {cards.map((card) => (
                            <div className="admin-card" key={card.title}>
                                <h3>{card.title}</h3>
                                <h1>{card.value}</h1>
                            </div>
                        ))}
                    </div>

                    <section className="dashboard-section">
                        <div className="section-header">
                            <h2>Recent Activity</h2>
                            <span className="section-badge">Live updates</span>
                        </div>
                        <div className="activity-card">
                            {stats.recent_activity?.length ? (
                                stats.recent_activity.map((item, index) => (
                                    <div className={`activity-item ${index % 2 === 0 ? "success" : "warning"}`} key={`${item.type}-${index}`}>
                                        <span className="activity-icon">{index % 2 === 0 ? "🟢" : "🟡"}</span>
                                        <p>{item.text}</p>
                                    </div>
                                ))
                            ) : (
                                <p className="empty-state">No recent activity yet.</p>
                            )}
                        </div>
                    </section>

                    <section className="dashboard-section">
                        <div className="section-header">
                            <h2>Pending Verification</h2>
                            <span className="section-badge">Needs review</span>
                        </div>
                        {pendingProfessionals.length ? (
                            pendingProfessionals.slice(0, 3).map((professional) => (
                                <div className="pending-card" key={professional.id}>
                                    <h3>{professional.full_name}</h3>
                                    <p>{professional.specialization || "Specialization pending"}</p>
                                </div>
                            ))
                        ) : (
                            <p className="empty-state">No pending verification requests.</p>
                        )}
                    </section>

                    <section className="dashboard-section">
                        <div className="section-header">
                            <h2>Notifications</h2>
                            <span className="section-badge">Latest</span>
                        </div>
                        <div className="activity-card">
                            {stats.notifications?.length ? (
                                stats.notifications.map((item, index) => (
                                    <div className={`activity-item ${index % 2 === 0 ? "warning" : "danger"}`} key={`${item.type}-${index}`}>
                                        <span className="activity-icon">🔔</span>
                                        <p>{item.text}</p>
                                    </div>
                                ))
                            ) : (
                                <p className="empty-state">No notifications yet.</p>
                            )}
                        </div>
                    </section>

                    <section className="dashboard-section">
                        <div className="section-header">
                            <h2>Quick Actions</h2>
                            <span className="section-badge">Go to</span>
                        </div>
                        <div className="quick-grid">
                            <button onClick={() => navigate("/admin/users")}>Manage Users</button>
                            <button onClick={() => navigate("/admin/professionals")}>Professionals</button>
                            <button onClick={() => navigate("/admin/reports")}>Reports</button>
                            <button onClick={() => navigate("/admin/analytics")}>Analytics</button>
                        </div>
                    </section>
                </>
            )}
        </AdminLayout>
    );
}

export default AdminDashboard;