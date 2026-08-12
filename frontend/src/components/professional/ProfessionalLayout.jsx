import ProfessionalSidebar from "./ProfessionalSidebar";
import ProfessionalTopbar from "./ProfessionalTopbar";

function ProfessionalLayout({ children }) {

    return (

        <div className="dashboard">

            <ProfessionalSidebar/>

            <div className="main-content">

                <ProfessionalTopbar/>

                {children}

            </div>

        </div>

    );

}

export default ProfessionalLayout;