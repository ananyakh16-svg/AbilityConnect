import { useEffect, useState } from "react";
import "../../styles/Admin.css";
import AdminSidebar from "../../components/admin/AdminSidebar";
import api from "../../api/api";

function AdminSettings() {
    const [settings, setSettings] = useState({
        platform_name: "AbilityConnect",
        support_email: "support@abilityconnect.com",
        maintenance_mode: false,
        appointment_duration_minutes: 30,
        specializations: [],
    });
    const [message, setMessage] = useState("");

    useEffect(() => {
        const loadSettings = async () => {
            try {
                const response = await api.get("/admin/settings/");
                setSettings(response.data || settings);
            } catch (err) {
                setMessage("Unable to load settings.");
            }
        };

        loadSettings();
    }, []);

    const handleSave = async () => {
        try {
            const response = await api.patch("/admin/settings/", settings);
            setSettings(response.data || settings);
            setMessage("Settings saved successfully.");
        } catch (err) {
            setMessage("Unable to save settings.");
        }
    };

    return (
        <div className="dashboard">
            <AdminSidebar />
            <div className="main-content">
                <h1 className="admin-title">Settings</h1>
                <div className="analytics-box">
                    <h2>Platform Settings</h2>

                    <div className="setting-item">
                        <label>Platform Name</label>
                        <input value={settings.platform_name || ""} onChange={(event) => setSettings({ ...settings, platform_name: event.target.value })} />
                    </div>

                    <div className="setting-item">
                        <label>Support Email</label>
                        <input value={settings.support_email || ""} onChange={(event) => setSettings({ ...settings, support_email: event.target.value })} />
                    </div>

                    <div className="setting-item">
                        <label>Maintenance Mode</label>
                        <select value={settings.maintenance_mode ? "enabled" : "disabled"} onChange={(event) => setSettings({ ...settings, maintenance_mode: event.target.value === "enabled" })}>
                            <option value="disabled">Disabled</option>
                            <option value="enabled">Enabled</option>
                        </select>
                    </div>

                    <div className="setting-item">
                        <label>Appointment Duration (minutes)</label>
                        <input type="number" value={settings.appointment_duration_minutes || 30} onChange={(event) => setSettings({ ...settings, appointment_duration_minutes: Number(event.target.value) })} />
                    </div>

                    <div className="setting-item">
                        <label>Specializations</label>
                        <input value={(settings.specializations || []).join(", ")} onChange={(event) => setSettings({ ...settings, specializations: event.target.value.split(",").map((value) => value.trim()).filter(Boolean) })} />
                    </div>

                    <button className="save-btn" onClick={handleSave}>Save Changes</button>
                    {message && <p style={{ color: "#fff", marginTop: 12 }}>{message}</p>}
                </div>
            </div>
        </div>
    );
}

export default AdminSettings;