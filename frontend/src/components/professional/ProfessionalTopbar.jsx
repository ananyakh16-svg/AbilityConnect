import "../../components/dashboard/Topbar.css";

import { Search, Bell, ChevronDown } from "lucide-react";

function ProfessionalTopbar() {

    const name =
        localStorage.getItem("full_name") || "Professional";

    return (

        <header className="topbar">

            <div className="search-box">

                <Search size={18}/>

                <input
                    placeholder="Search patients..."
                />

            </div>

            <div className="topbar-right">

                <button className="notification-btn">

                    <Bell size={20}/>

                    <span className="notification-dot"></span>

                </button>

                <div className="profile-section">

                    <img
                        src={`https://ui-avatars.com/api/?name=${name}&background=2563eb&color=fff`}
                        alt=""
                    />

                    <div>

                        <h4>{name}</h4>

                        <p>Professional</p>

                    </div>

                    <ChevronDown size={18}/>

                </div>

            </div>

        </header>

    );

}

export default ProfessionalTopbar;