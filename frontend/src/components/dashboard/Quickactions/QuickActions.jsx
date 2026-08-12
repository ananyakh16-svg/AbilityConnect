import "./QuickActions.css";
import {
  FaSearch,
  FaCalendarPlus,
  FaUserEdit,
  FaComments
} from "react-icons/fa";

function QuickActions() {

    const actions = [

        {
            icon:<FaSearch />,
            title:"Find Providers",
            desc:"Search verified professionals"
        },

        {
            icon:<FaCalendarPlus />,
            title:"Book Session",
            desc:"Schedule a new appointment"
        },

        {
            icon:<FaUserEdit />,
            title:"Edit Profile",
            desc:"Update your information"
        },

        {
            icon:<FaComments />,
            title:"Community",
            desc:"Join discussions"
        }

    ];

    return (

        <section id="actions" className="quick-actions">

            <h2>Quick Actions</h2>

            <div className="actions-grid">

                {actions.map((action,index)=>(

                    <div className="action-card" key={index}>

                        <div className={`action-icon action-${index + 1}`}>
                            {action.icon}
                        </div>

                        <h3>{action.title}</h3>

                        <p>{action.desc}</p>

                    </div>

                ))}

            </div>

        </section>

    );

}

export default QuickActions;