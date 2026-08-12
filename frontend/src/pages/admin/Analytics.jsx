import { useEffect, useState } from "react";
import "../../styles/Admin.css";
import AdminSidebar from "../../components/admin/AdminSidebar";
import api from "../../api/api";

function Analytics() {
    const [stats, setStats] = useState({
        monthly_registrations: [],
        professional_growth: [],
        monthly_appointments: [],
        appointment_status_chart: [],
        therapy_note_stats: [],
        total_users: 0,
        total_professionals: 0,
        total_appointments: 0,
        total_therapy_notes: 0,
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadAnalytics = async () => {
            try {
                const response = await api.get("/admin/analytics/");
                setStats(response.data || {});
            } catch (err) {
                setError("Unable to load analytics.");
            } finally {
                setLoading(false);
            }
        };

        loadAnalytics();
    }, []);

    const renderSeries = (series) => {
        const max = Math.max(...series.map((entry) => entry.count), 1);
        return (
            <div className="activity-card">
                {series.map((entry) => (
                    <div className="pending-card" key={entry.month}>
                        <strong>{entry.month}</strong>
                        <p>{entry.count} records</p>
                        <div style={{ width: `${(entry.count / max) * 100}%`, height: 8, borderRadius: 999, background: "#2563EB" }} />
                    </div>
                ))}
            </div>
        );
    };

    return (
        <div className="dashboard">
            <AdminSidebar />
            <div className="main-content">
                <h1 className="admin-title">Analytics</h1>

                {loading ? (
                    <p className="empty-state">Loading analytics...</p>
                ) : error ? (
                    <p className="empty-state">{error}</p>
                ) : (
                    <>
                        <div className="admin-card-grid">
                            <div className="admin-card"><h3>Total Users</h3><h1>{stats.total_users}</h1></div>
                            <div className="admin-card"><h3>Professionals</h3><h1>{stats.total_professionals}</h1></div>
                            <div className="admin-card"><h3>Appointments</h3><h1>{stats.total_appointments}</h1></div>
                            <div className="admin-card"><h3>Therapy Notes</h3><h1>{stats.total_therapy_notes}</h1></div>
                        </div>

                        <div className="analytics-box">
                            <h2>Monthly Registrations</h2>
                            {renderSeries(stats.monthly_registrations)}
                        </div>

                        <div className="analytics-box">
                            <h2>Monthly Appointments</h2>
                            {renderSeries(stats.monthly_appointments)}
                        </div>

                        <div className="analytics-box">
                            <h2>Appointment Status Chart</h2>
                            <ul className="analytics-list">
                                {stats.appointment_status_chart.map((entry) => (
                                    <li key={entry.status}>{entry.status}: {entry.count}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="analytics-box">
                            <h2>Professional Growth</h2>
                            {renderSeries(stats.professional_growth)}
                        </div>

                        <div className="analytics-box">
                            <h2>Therapy Note Statistics</h2>
                            {renderSeries(stats.therapy_note_stats)}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default Analytics;