import "./Sidebar.css";

import {
    LayoutDashboard,
    User,
    Search,
    CalendarCheck,
    Users,
    Settings,
    LogOut,
} from "lucide-react";

import { NavLink } from "react-router-dom";


function Sidebar() {

    const role = localStorage.getItem("role");

    const fullName =
        localStorage.getItem("full_name") || "User";


    // ==========================================
    // USER MENU
    // ==========================================

    const userMenu = [

        {
            title: "Dashboard",
            path: "/dashboard",
            icon: <LayoutDashboard size={20} />,
        },

        {
            title: "Profile",
            path: "/user/profile",
            icon: <User size={20} />,
        },

        {
            title: "Search Services",
            path: "/search-services",
            icon: <Search size={20} />,
        },

        {
            title: "Accessible Places",
            path: "/accessible-places",
            icon: <Search size={20} />,
        },

        {
            title: "My Appointments",
            path: "/user/appointments",
            icon: <CalendarCheck size={20} />,
        },

        {
            title: "Community",
            path: "/community",
            icon: <Users size={20} />,
        },

        {
            title: "Settings",
            path: "/settings",
            icon: <Settings size={20} />,
        },

    ];


    // ==========================================
    // PROFESSIONAL MENU
    // ==========================================

    const professionalMenu = [

        {
            title: "Dashboard",
            path: "/dashboard",
            icon: <LayoutDashboard size={20} />,
        },

        {
            title: "Profile",
            path: "/professional/profile",
            icon: <User size={20} />,
        },

        {
            title: "Appointments",
            path: "/professional/appointments",
            icon: <CalendarCheck size={20} />,
        },

        {
            title: "Availability",
            path: "/professional/availability",
            icon: <CalendarCheck size={20} />,
        },

        {
            title: "Patients",
            path: "/professional/patients",
            icon: <Users size={20} />,
        },

        {
            title: "Settings",
            path: "/settings",
            icon: <Settings size={20} />,
        },

    ];


    const menu =
        role === "professional"
            ? professionalMenu
            : userMenu;


    // ==========================================
    // LOGOUT
    // ==========================================

    const handleLogout = () => {

        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("role");
        localStorage.removeItem("full_name");

        window.location.href = "/login";

    };


    return (

        <aside className="sidebar">


            {/* ==========================================
                LOGO
            ========================================== */}

            <div className="logo-section">

                <div className="logo-circle">
                    A
                </div>

                <div className="logo-text">

                    <h2>
                        AbilityConnect
                    </h2>

                    <p>
                        Empowering Every Ability
                    </p>

                </div>

            </div>


            {/* ==========================================
                MENU
            ========================================== */}

            <nav className="menu">

                {menu.map((item) => (

                    <NavLink
                        key={item.title}
                        to={item.path}
                        className={({ isActive }) =>
                            isActive
                                ? "menu-item active"
                                : "menu-item"
                        }
                    >

                        {item.icon}

                        <span>
                            {item.title}
                        </span>

                    </NavLink>

                ))}

            </nav>


            {/* ==========================================
                USER CARD
            ========================================== */}

            <div className="user-card">

                <img
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                        fullName
                    )}&background=2563eb&color=fff`}
                    alt="User"
                />

                <div>

                    <h4>
                        {fullName}
                    </h4>

                    <p>

                        {role === "professional"
                            ? "Healthcare Professional"
                            : "Care Seeker"}

                    </p>

                </div>

            </div>


            {/* ==========================================
                LOGOUT
            ========================================== */}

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


export default Sidebar;