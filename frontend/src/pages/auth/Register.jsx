import "../../styles/Register.css";
import Logo from "../../components/ui/Logo/Logo";

import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { User, Stethoscope } from "lucide-react";
import api from "../../api/api";

function Register() {

    const navigate = useNavigate();

    const [selectedRole, setSelectedRole] = useState("");
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        full_name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        role: "",
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };

    const handleRegister = async (e) => {

        e.preventDefault();

        if (
            !formData.full_name ||
            !formData.email ||
            !formData.phone ||
            !formData.password ||
            !formData.confirmPassword ||
            !formData.role
        ) {
            alert("Please fill all fields.");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        try {

            setLoading(true);

            const response = await api.post("/register/", {
                full_name: formData.full_name,
                email: formData.email,
                phone: formData.phone,
                password: formData.password,
                role: formData.role,
            });

            alert(response.data.message);

            navigate("/login");

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.email?.[0] ||
                error.response?.data?.phone?.[0] ||
                error.response?.data?.full_name?.[0] ||
                "Registration failed!"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="register-page">

            <div className="register-box">

                <Logo />

                <h1>Create Your Account</h1>

                <p className="subtitle">
                    Join AbilityConnect and connect with trusted care,
                    therapy and support services.
                </p>

                <form className="register-form" onSubmit={handleRegister}>

                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="full_name"
                            placeholder="Enter your full name"
                            value={formData.full_name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Phone Number</label>
                        <input
                            type="text"
                            name="phone"
                            placeholder="Enter your phone number"
                            value={formData.phone}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm your password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                        />
                    </div>

                    <h3 className="role-title">
                        Choose Your Role
                    </h3>

                    <div className="role-selection">

                        <div
                            className={`role-box ${selectedRole === "user" ? "selected-role" : ""}`}
                            onClick={() => {

                                setSelectedRole("user");

                                setFormData({
                                    ...formData,
                                    role: "user",
                                });

                            }}
                        >

                            <User size={42} />

                            <h4>Care Seeker</h4>

                            <p>
                                Find caregivers, therapists and trusted support services.
                            </p>

                        </div>

                        <div
                            className={`role-box ${selectedRole === "professional" ? "selected-role" : ""}`}
                            onClick={() => {

                                setSelectedRole("professional");

                                setFormData({
                                    ...formData,
                                    role: "professional",
                                });

                            }}
                        >

                            <Stethoscope size={42} />

                            <h4>Care Provider</h4>

                            <p>
                                Offer therapy, healthcare and professional assistance.
                            </p>

                        </div>

                    </div>

                    <button
                        type="submit"
                        className="register-btn"
                        disabled={loading}
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>

                </form>

                <p className="login-text">

                    Already have an account?

                    <span onClick={() => navigate("/login")}>
                        Login
                    </span>

                </p>

            </div>

        </div>

    );

}

export default Register;