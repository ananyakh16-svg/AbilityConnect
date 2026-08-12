import "./Bottom.css";
import {
    Heart,
    ShieldCheck,
    Phone,
    Mail,
} from "lucide-react";

function Bottom() {
    return (
        <footer className="dashboard-footer">

            <div className="footer-left">

                <h3>AbilityConnect</h3>

                <p>
                    Connecting care seekers with trusted healthcare
                    professionals through a secure and accessible platform.
                </p>

            </div>

            <div className="footer-middle">

                <h4>Support</h4>

                <p>
                    <Phone size={16} />
                    +91 98765 43210
                </p>

                <p>
                    <Mail size={16} />
                    support@abilityconnect.com
                </p>

            </div>

            <div className="footer-right">

                <div className="footer-item">

                    <ShieldCheck size={20} />

                    <span>Verified Professionals</span>

                </div>

                <div className="footer-item">

                    <Heart size={20} />

                    <span>Accessible Healthcare</span>

                </div>

            </div>

        </footer>
    );
}

export default Bottom;