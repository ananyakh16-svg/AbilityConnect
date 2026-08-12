import "./QuickNavigation.css";
import {
    LayoutDashboard,
    BarChart3,
    CalendarDays,
    Zap,
    Bell,
} from "lucide-react";

function QuickNavigation() {

    const scrollToSection = (id) => {

        const section = document.getElementById(id);

        if (section) {

            section.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });

        }

    };

    return (

        <div className="quick-navigation">

            <button onClick={() => scrollToSection("hero")}>

                <LayoutDashboard size={18} />

                Overview

            </button>

            <button onClick={() => scrollToSection("statistics")}>

                <BarChart3 size={18} />

                Statistics

            </button>

            <button onClick={() => scrollToSection("sessions")}>

                <CalendarDays size={18} />

                Sessions

            </button>

            <button onClick={() => scrollToSection("actions")}>

                <Zap size={18} />

                Actions

            </button>

            <button onClick={() => scrollToSection("notifications")}>

                <Bell size={18} />

                Alerts

            </button>

        </div>

    );

}

export default QuickNavigation;