import { useState } from "react";
import "../../styles/Admin.css";
import AdminSidebar from "../../components/admin/AdminSidebar";
import api from "../../api/api";

function Reports() {
    const [exportType, setExportType] = useState("users");
    const [message, setMessage] = useState("");

    const handleExport = async () => {
        try {
            const response = await api.get(`/admin/reports/`, { params: { type: exportType }, responseType: "blob" });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", `${exportType}.csv`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            setMessage(`${exportType} exported successfully.`);
        } catch (err) {
            setMessage("Unable to export report.");
        }
    };

    return (
        <div className="dashboard">
            <AdminSidebar />
            <div className="main-content">
                <h1 className="admin-title">Reports</h1>

                <div className="analytics-box">
                    <h2>Export Data</h2>
                    <label className="setting-item">
                        <span style={{ color: "#fff", marginBottom: 8 }}>Select export</span>
                        <select value={exportType} onChange={(event) => setExportType(event.target.value)}>
                            <option value="users">Export Users</option>
                            <option value="professionals">Export Professionals</option>
                            <option value="appointments">Export Appointments</option>
                            <option value="therapy-notes">Export Therapy Notes</option>
                        </select>
                    </label>
                    <button className="save-btn" onClick={handleExport}>Download CSV</button>
                    {message && <p style={{ color: "#fff", marginTop: 12 }}>{message}</p>}
                </div>
            </div>
        </div>
    );
}

export default Reports;