import "../../styles/auth.css";
import Card from "../../components/ui/Card/Card";
import Logo from "../../components/ui/Logo/Logo";
import Input from "../../components/ui/Input/Input";
import Button from "../../components/ui/Button/Button";
import { Link } from "react-router-dom";
import "./ForgotPassword.css";

function ForgotPassword() {
  return (
    <div className="auth-container">
      <Card>

        <Logo />

        <h2 className="forgot-title">Forgot Password</h2>

        <p className="forgot-subtitle">
          Enter your registered email address.
          We'll send you a password reset link.
        </p>

        <Input
          label="Email"
          type="email"
          placeholder="Enter your email"
        />

        <Button
          text="Send Reset Link"
          type="primary"
        />

        <p className="forgot-footer">
          <Link to="/login">← Back to Login</Link>
        </p>

      </Card>
    </div>
  );
}

export default ForgotPassword;