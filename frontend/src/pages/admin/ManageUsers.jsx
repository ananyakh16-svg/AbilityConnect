import { useEffect, useState } from "react";
import { Search, Trash2, Eye, UserCog } from "lucide-react";
import "../../styles/Admin.css";
import AdminSidebar from "../../components/admin/AdminSidebar";
import api from "../../api/api";

function ManageUsers() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [selectedUser, setSelectedUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const timer = setTimeout(() => {
            const loadUsers = async () => {
                try {
                    const response = await api.get("/admin/users/", { params: { search, status } });
                    setUsers(response.data || []);
                    setError("");
                } catch (err) {
                    setError("Unable to load users.");
                } finally {
                    setLoading(false);
                }
            };

            loadUsers();
        }, 300);

        return () => clearTimeout(timer);
    }, [search, status]);

    const handleToggleStatus = async (user) => {
        try {
            const response = await api.patch(`/admin/users/${user.id}/`, { is_active: !user.is_active });
            setUsers((current) => current.map((item) => (item.id === user.id ? { ...item, is_active: response.data.is_active } : item)));
        } catch (err) {
            setError("Unable to update this user.");
        }
    };

    const handleDelete = async (userId) => {
        if (!window.confirm("Delete this user?")) return;
        try {
            await api.delete(`/admin/users/${userId}/`);
            setUsers((current) => current.filter((user) => user.id !== userId));
            if (selectedUser?.id === userId) setSelectedUser(null);
        } catch (err) {
            setError("Unable to delete this user.");
        }
    };

    return (
        <div className="dashboard">
            <AdminSidebar />
            <div className="main-content">
                <h1 className="admin-title">User Management</h1>

                <div className="admin-search">
                    <Search size={18} />
                    <input
                        placeholder="Search users by name, email or phone"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </div>

                <div className="section-header">
                    <label className="setting-item" style={{ marginBottom: 0 }}>
                        <span style={{ color: "#fff", marginBottom: 8 }}>Filter</span>
                        <select value={status} onChange={(event) => setStatus(event.target.value)}>
                            <option value="">All users</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </label>
                </div>

                {loading ? (
                    <p className="empty-state">Loading users...</p>
                ) : error ? (
                    <p className="empty-state">{error}</p>
                ) : (
                    <>
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Role</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id}>
                                        <td>{user.full_name}</td>
                                        <td>{user.email}</td>
                                        <td>{user.phone}</td>
                                        <td>{user.role}</td>
                                        <td>
                                            <span className={`status ${user.is_active ? "approved" : "rejected"}`}>
                                                {user.is_active ? "Active" : "Inactive"}
                                            </span>
                                        </td>
                                        <td>
                                            <button className="view-btn" onClick={() => setSelectedUser(user)}>
                                                <Eye size={18} />
                                            </button>
                                            <button className="approve-btn" onClick={() => handleToggleStatus(user)}>
                                                <UserCog size={18} />
                                            </button>
                                            <button className="delete-btn" onClick={() => handleDelete(user.id)}>
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {selectedUser && (
                            <div className="analytics-box">
                                <h2>{selectedUser.full_name}</h2>
                                <p>Email: {selectedUser.email}</p>
                                <p>Phone: {selectedUser.phone}</p>
                                <p>Role: {selectedUser.role}</p>
                                <p>Verification: {selectedUser.verification_status}</p>
                                <p>Status: {selectedUser.is_active ? "Active" : "Inactive"}</p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

export default ManageUsers;