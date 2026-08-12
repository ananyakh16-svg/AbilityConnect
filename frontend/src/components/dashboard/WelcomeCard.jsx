import "./WelcomeCard.css";
import Button from "../ui/Button/Button";
import {
  CalendarDays,
  BriefcaseMedical,
  MessageCircle,
} from "lucide-react";

function WelcomeCard() {

  const userName = "Ananya";

  return (
    <section className="dashboard-welcome-card">

      <div className="welcome-content">

        <span className="welcome-tag">
          Connecting Care. Empowering Lives.
        </span>

        <h1>
          Welcome back, {userName}! 👋
        </h1>

        <p>
          Manage appointments, discover trusted caregivers,
          and access accessibility services—all from one place.
        </p>

        <Button>
          Find Services
        </Button>

        <div className="welcome-stats">

          <div className="mini-card">
            <CalendarDays size={18}/>
            <div>
              <h4>Today</h4>
              <p>2 Appointments</p>
            </div>
          </div>

          <div className="mini-card">
            <BriefcaseMedical size={18}/>
            <div>
              <h4>3</h4>
              <p>Active Services</p>
            </div>
          </div>

          <div className="mini-card">
            <MessageCircle size={18}/>
            <div>
              <h4>12</h4>
              <p>Community Posts</p>
            </div>
          </div>

        </div>

      </div>

     {/* <div className="welcome-image">
  <img
    src="/images/welcome-dashboard.png"
    alt="AbilityConnect"
  />
</div> */}
    </section>
  );
}

export default WelcomeCard;