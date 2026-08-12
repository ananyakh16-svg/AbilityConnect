import "./Dashboard.css";
import Sidebar from "../../components/dashboard/Sidebar";
import Topbar from "../../components/dashboard/Topbar";

import UserDashboardContent from "../../components/dashboard/user/UserDashboardContent";
import ProfessionalDashboardContent from "../../components/dashboard/professional/ProfessionalDashboardContent";

function Dashboard() {

  const role = localStorage.getItem("role");

  return (
    <div className="dashboard">

      <Sidebar />

      <div className="main-content">

        <Topbar />

        {role === "professional" ? (
          <ProfessionalDashboardContent />
        ) : (
          <UserDashboardContent />
        )}

      </div>

    </div>
  );
}

export default Dashboard;