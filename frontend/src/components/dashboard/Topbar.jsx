import "./Topbar.css";

import {
    Search,
    Bell,
    ChevronDown,
    LayoutDashboard,
    CalendarCheck,
    User,
    LogOut,
    Users,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Topbar() {

    const navigate = useNavigate();

    const role = localStorage.getItem("role");
    const fullName = localStorage.getItem("full_name") || "User";

    const [search, setSearch] = useState("");
    const [showMenu, setShowMenu] = useState(false);


    const profilePath =
        role === "professional"
            ? "/professional/profile"
            : "/user/profile";


    const handleSearch = (e) => {

        if (e.key === "Enter") {

            if (search.trim() === "") return;

            navigate(
                `/search?query=${encodeURIComponent(search)}`
            );
        }
    };


    const scrollToSection = (sectionId) => {

        const section = document.getElementById(sectionId);

        if (section) {
            section.scrollIntoView({
                behavior: "smooth"
            });
        }

    };


    const logout = () => {

        localStorage.clear();

        navigate("/login");

    };


    return (

        <header className="topbar">


            {/* Search */}

            <div className="search-box">

                <Search size={18} />

                <input
                    type="text"
                    placeholder="Search caregivers, therapists..."
                    value={search}
                    onChange={(e)=>
                        setSearch(e.target.value)
                    }
                    onKeyDown={handleSearch}
                />

            </div>



            {/* Dashboard Section Navigation */}

            <div className="topbar-links">


                <button
                    onClick={() =>
                        scrollToSection("dashboard-top")
                    }
                >

                    <LayoutDashboard size={18}/>

                    Dashboard

                </button>



                <button
                    onClick={() =>
                        scrollToSection("appointments")
                    }
                >

                    <CalendarCheck size={18}/>

                    Appointments

                </button>



                <button
                    onClick={() =>
                        scrollToSection("professionals")
                    }
                >

                    <Users size={18}/>

                    Professionals

                </button>



                <button
                    onClick={() =>
                        scrollToSection("notifications")
                    }
                >

                    <Bell size={18}/>

                    Notifications

                </button>


            </div>




            {/* Right Side */}

            <div className="topbar-right">


                <button className="notification-btn">

                    <Bell size={20}/>

                </button>




                <div
                    className="profile-section"
                    onClick={() =>
                        setShowMenu(!showMenu)
                    }
                >


                    <img
                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                            fullName
                        )}&background=2563eb&color=fff`}
                        alt="Profile"
                    />



                    <div>

                        <h4>{fullName}</h4>

                        <p>
                            {role === "professional"
                                ? "Professional"
                                : "Care Seeker"}
                        </p>

                    </div>



                    <ChevronDown size={18}/>



                    {showMenu && (

                        <div className="profile-dropdown">


                            <button
                                onClick={() =>
                                    navigate(profilePath)
                                }
                            >

                                <User size={17}/>

                                My Profile

                            </button>



                            <button
                                onClick={logout}
                            >

                                <LogOut size={17}/>

                                Logout

                            </button>


                        </div>

                    )}


                </div>


            </div>


        </header>

    );

}


export default Topbar;