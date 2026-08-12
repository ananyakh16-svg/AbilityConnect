import "./TrustedStats.css";
import {
  Users,
  ShieldCheck,
  CalendarCheck,
  Star,
} from "lucide-react";

function TrustedStats() {
  return (
    <section className="stats-section">

      <div className="stats-heading">
        <h2>Trusted by Thousands</h2>
        <p>
          Connecting people with verified care providers across the country.
        </p>
      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-icon blue">
            <Users size={30} />
          </div>

          <h3>15,000+</h3>
          <span>Registered Users</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <ShieldCheck size={30} />
          </div>

          <h3>850+</h3>
          <span>Verified Professionals</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">
            <CalendarCheck size={30} />
          </div>

          <h3>12,000+</h3>
          <span>Appointments Completed</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple">
            <Star size={30} />
          </div>

          <h3>98%</h3>
          <span>User Satisfaction</span>
        </div>

      </div>

    </section>
  );
}

export default TrustedStats;