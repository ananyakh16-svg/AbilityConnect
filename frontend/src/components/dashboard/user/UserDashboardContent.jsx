import Hero from "../Hero";
import UpcomingSessions from "../UpcomingSessions";
import RecentNotifications from "../RecentNotifications/RecentNotifications";
import RecommendedProfessionals from "../RecommendedProfessionals";
import Bottom from "../Bottom/Bottom";

function UserDashboard() {
    return (
        <>
            <Hero />

            <section id="appointments">
                <UpcomingSessions />
            </section>

            <section id="professionals">
                <RecommendedProfessionals />
            </section>

            <section id="notifications">
                <RecentNotifications />
            </section>

            <Bottom />
        </>
    );
}

export default UserDashboard;