import "./AdminTopbar.css";

import {
    Bell,
    Search,
    ChevronDown,
} from "lucide-react";

function AdminTopbar() {

    const name =
        localStorage.getItem("full_name") || "Admin";

    return (

        <header className="topbar">

            <div className="search-box">

                <Search size={18} />

                <input
                    placeholder="Search users, professionals..."
                />

            </div>

            <div className="topbar-right">

                <button className="notification-btn">

                    <Bell size={20} />

                    <span className="notification-dot"></span>

                </button>

                <div className="profile-section">

                    <img
                        src={`https://ui-avatars.com/api/?name=${name}&background=2563eb&color=fff`}
                        alt="Admin"
                    />

                    <div>

                        <h4>{name}</h4>

                        <p>Administrator</p>

                    </div>

                    <ChevronDown size={18} />

                </div>

            </div>

        </header>

    );
}

export default AdminTopbar;