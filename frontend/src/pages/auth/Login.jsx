import Card from "../../components/ui/Card/Card";
import Input from "../../components/ui/Input/Input";
import Button from "../../components/ui/Button/Button";
import "../../styles/auth.css";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../../components/ui/Logo/Logo";
import { useState } from "react";
import api from "../../api/api";

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async () => {
    try {
      const response = await api.post("/login/", formData);

      const accessToken = (response.data.access || "").toString().trim();
      localStorage.setItem("access", accessToken);
      localStorage.setItem("token", accessToken);
      localStorage.setItem("refresh", response.data.refresh || "");
      localStorage.setItem("role", response.data.role || "");
      localStorage.setItem("full_name", response.data.full_name || "");
      sessionStorage.setItem("access", accessToken);
      sessionStorage.setItem("token", accessToken);

      const role = response.data.role;

      if (role === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else if (role === "professional") {
        navigate("/professional/dashboard", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
      }
    } catch (error) {
      console.error("Login failed:", error);
      alert("Invalid email or password");
    }
  };

  return (
    <div className="login-page">
      {/* Left Side */}
      <div className="login-left">
        <Logo />

        <h1>Welcome Back!</h1>

        <p>
          Sign in to continue accessing trusted caregivers,
          healthcare professionals, therapists and accessibility
          services through AbilityConnect.
        </p>

        <div className="illustration-placeholder">Illustration Coming Soon</div>
      </div>

      {/* Right Side */}
      <div className="login-right">
        <Card>
          <h2 className="login-title">Sign In</h2>

          <p className="login-subtitle">Enter your credentials below.</p>

          <Input
            label="Email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />

          <Input
            label="Password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            rightElement={
              <span
                className="input-right-element"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🙈" : "👁️"}
              </span>
            }
          />

          <Button text="Login" type="primary" onClick={handleLogin} />

          <div className="login-links">
            <Link to="/forgot-password">Forgot Password?</Link>

            <p>
              Don't have an account?
              <Link to="/register">Create Account</Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default Login;