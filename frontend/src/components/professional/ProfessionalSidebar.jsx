import "./ProfessionalSidebar.css";

import {
    LayoutDashboard,
    User,
    CalendarDays,
    Clock3,
    Users,
    Star,
    LogOut,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

function ProfessionalSidebar() {

    const navigate = useNavigate();

    const handleLogout = () => {

        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("role");
        localStorage.removeItem("full_name");

        navigate("/login");

    };

    return (

        <aside className="sidebar">

            <div className="logo-section">

                <div className="logo-circle">
                    A
                </div>

                <div className="logo-text">

                    <h2>AbilityConnect</h2>

                    <p>Professional Portal</p>

                </div>

            </div>

            <nav className="menu">

                <NavLink
                    to="/professional/dashboard"
                    className={({ isActive }) =>
                        isActive ? "menu-item active" : "menu-item"
                    }
                >
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink
                    to="/professional/profile"
                    className={({ isActive }) =>
                        isActive ? "menu-item active" : "menu-item"
                    }
                >
                    <User size={20} />
                    <span>My Profile</span>
                </NavLink>

                <NavLink
                    to="/professional/appointments"
                    className={({ isActive }) =>
                        isActive ? "menu-item active" : "menu-item"
                    }
                >
                    <CalendarDays size={20} />
                    <span>Appointments</span>
                </NavLink>

                <NavLink
                    to="/professional/availability"
                    className={({ isActive }) =>
                        isActive ? "menu-item active" : "menu-item"
                    }
                >
                    <Clock3 size={20} />
                    <span>Availability</span>
                </NavLink>

                <NavLink
                    to="/professional/patients"
                    className={({ isActive }) =>
                        isActive ? "menu-item active" : "menu-item"
                    }
                >
                    <Users size={20} />
                    <span>Patients</span>
                </NavLink>

                <NavLink
                    to="/professional/reviews"
                    className={({ isActive }) =>
                        isActive ? "menu-item active" : "menu-item"
                    }
                >
                    <Star size={20} />
                    <span>Reviews</span>
                </NavLink>

            </nav>

            <button
                className="logout-btn"
                onClick={handleLogout}
            >
                <LogOut size={20} />
                Logout
            </button>

        </aside>

    );

}

export default ProfessionalSidebar;