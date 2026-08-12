import { useEffect, useState } from "react";
import api from "../../../api/api";
import "./RecentNotifications.css";

import {
  Bell,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Clock3,
} from "lucide-react";

function RecentNotifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await api.get("/appointments/my/");

      const latest = response.data
        .slice(0, 5)
        .map((appointment) => ({
          id: appointment.id,
          status: appointment.status,
          professional: appointment.professional_name,
          date: appointment.appointment_date,
        }));

      setNotifications(latest);
    } catch (error) {
      console.log(error);
    }
  };

  const getIcon = (status) => {
    switch (status) {
      case "accepted":
        return <CheckCircle2 className="accepted" size={20} />;

      case "rejected":
        return <XCircle className="rejected" size={20} />;

      case "completed":
        return <CheckCircle2 className="completed" size={20} />;

      default:
        return <Clock3 className="pending" size={20} />;
    }
  };

  return (
    <section className="notifications">

      <div className="notification-header">

        <h2>

          <Bell size={22} />

          Recent Notifications

        </h2>

      </div>

      {notifications.length === 0 ? (

        <div className="notification-empty">

          No recent notifications.

        </div>

      ) : (

        notifications.map((item) => (

          <div
            key={item.id}
            className="notification-card"
          >

            <div className="notification-icon">

              {getIcon(item.status)}

            </div>

            <div className="notification-content">

              <h4>

                Appointment with {item.professional}

              </h4>

              <p>

                Status changed to{" "}

                <strong>

                  {item.status.toUpperCase()}

                </strong>

              </p>

              <span>

                <CalendarDays size={15} />

                {item.date}

              </span>

            </div>

          </div>

        ))

      )}

    </section>
  );
}

export default RecentNotifications;