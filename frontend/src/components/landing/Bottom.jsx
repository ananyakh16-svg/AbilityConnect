import "./Bottom.css";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Mail, Phone, MapPin } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-grid">

        <div className="footer-about">

          <h2>AbilityConnect</h2>

          <p>
            Empowering differently-abled individuals by connecting
            them with trusted caregivers, therapists and accessibility
            services.
          </p>

          <div className="social-icons">
            <FaFacebookF />
            <FaInstagram />
            <FaLinkedinIn />
          </div>

        </div>

        <div>

          <h3>Quick Links</h3>

          <ul>
            <li>Home</li>
            <li>Features</li>
            <li>Services</li>
            <li>FAQ</li>
          </ul>

        </div>

        <div>

          <h3>Services</h3>

          <ul>
            <li>Caregivers</li>
            <li>Therapists</li>
            <li>Home Nursing</li>
            <li>Special Education</li>
          </ul>

        </div>

        <div>

          <h3>Contact</h3>

          <ul>

            <li>
              <Mail size={18}/>
              support@abilityconnect.com
            </li>

            <li>
              <Phone size={18}/>
              +91 9876543210
            </li>

            <li>
              <MapPin size={18}/>
              Kerala, India
            </li>

          </ul>

        </div>

      </div>

      <div className="footer-bottom">

        © 2026 AbilityConnect. All Rights Reserved.

      </div>

    </footer>
  );
}

export default Footer;