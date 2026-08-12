import "./Welcome.css";
import Button from "../../components/ui/Button/Button";
import { useNavigate } from "react-router-dom";

function Welcome() {
    const navigate = useNavigate();
  return (
    <div className="welcome-container">
      <div className="welcome-card">
        <h1>AbilityConnect</h1>

        <p>
          Connecting people with care, therapy,
          professionals and community support.
        </p>
        <Button
    text="Create Account"
    type="primary"
    onClick={() => navigate("/register")}
/>

<Button
    text="Login"
    type="secondary"
    onClick={() => navigate("/login")}
/>


        <p className="guest">
          Continue as Guest
        </p>
      </div>
    </div>
  );
}

export default Welcome;