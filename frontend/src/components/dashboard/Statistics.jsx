import "./Statistics.css";
import {
  FaUsers,
  FaUserMd,
  FaCalendarCheck,
  FaHandsHelping
} from "react-icons/fa";

function Statistics() {

    const stats = [

        {
            icon:<FaUsers />,
            number:"1,250+",
            title:"Users Connected",
            growth:"+12% this month"
        },

        {
            icon:<FaUserMd />,
            number:"180+",
            title:"Verified Providers",
            growth:"+8 new this week"
        },

        {
            icon:<FaCalendarCheck />,
            number:"520+",
            title:"Appointments",
            growth:"Today's Schedule"
        },

        {
            icon:<FaHandsHelping />,
            number:"98%",
            title:"Support Success",
            growth:"Community Rating"
        }

    ];

    return(

        <section id="statistics" className="statistics">

            <div className="section-header">

                <h2>Dashboard Overview</h2>

                <p>
                    A quick overview of your platform activity.
                </p>

            </div>
            <div className="stats-grid">

                {stats.map((item,index)=>(

                    <div className={`stat-card stat-${index + 1}`} key={index}>

                        <div className="stat-icon">
                            {item.icon}
                        </div>

                        <h3>{item.number}</h3>

                        <h4>{item.title}</h4>

                        <span>{item.growth}</span>

                    </div>

                ))}

            </div>

        </section>

    );

}

export default Statistics;