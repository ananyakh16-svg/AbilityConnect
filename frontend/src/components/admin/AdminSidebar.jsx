import "../../styles/Admin.css";

import {
    LayoutDashboard,
    Users,
    UserCheck,
    BadgeCheck,
    CalendarCheck,
    Accessibility,
    BarChart3,
    FileWarning,
    Settings,
    LogOut,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function AdminSidebar() {
    return (
        <aside className="sidebar">

            <div className="logo-section">
                <div className="logo-circle">
                    A
                </div>

                <div className="logo-text">
                    <h2>AbilityConnect</h2>
                    <p>Admin Portal</p>
                </div>
            </div>

            <nav className="menu">

                <NavLink to="/admin/dashboard" className="menu-item">
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink to="/admin/users" className="menu-item">
                    <Users size={20} />
                    <span>Users</span>
                </NavLink>

                <NavLink to="/admin/professionals" className="menu-item">
                    <UserCheck size={20} />
                    <span>Professionals</span>
                </NavLink>

                <NavLink to="/admin/verification" className="menu-item">
                    <BadgeCheck size={20} />
                    <span>Verification</span>
                </NavLink>

                <NavLink to="/admin/appointments" className="menu-item">
                    <CalendarCheck size={20} />
                    <span>Appointments</span>
                </NavLink>

                <NavLink to="/admin/accessible-places" className="menu-item">
                    <Accessibility size={20} />
                    <span>Accessible Places</span>
                </NavLink>

                <NavLink to="/admin/analytics" className="menu-item">
                    <BarChart3 size={20} />
                    <span>Analytics</span>
                </NavLink>

                <NavLink to="/admin/reports" className="menu-item">
                    <FileWarning size={20} />
                    <span>Reports</span>
                </NavLink>

                <NavLink to="/admin/settings" className="menu-item">
                    <Settings size={20} />
                    <span>Settings</span>
                </NavLink>

            </nav>

            <button className="logout-btn">
                <LogOut size={20} />
                <span>Logout</span>
            </button>

        </aside>
    );
}

export default AdminSidebar;