import api from "../../api/api";
import "../../styles/auth.css";

import Card from "../../components/ui/Card/Card";
import Logo from "../../components/ui/Logo/Logo";
import Input from "../../components/ui/Input/Input";
import Button from "../../components/ui/Button/Button";

import { useState } from "react";
import { useNavigate } from "react-router-dom";


function UserRegistration() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });


  const [error, setError] = useState("");


  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };


  const handleSubmit = async () => {

    setError("");

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.password ||
      !formData.confirmPassword
    ) {

      setError("Please fill in all fields.");
      return;

    }


    if (formData.password !== formData.confirmPassword) {

      setError("Passwords do not match.");
      return;

    }


    try {

      await api.post("register/", {

        full_name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        role: "USER",

      });


      alert("Registration successful!");

      navigate("/login");


    } catch (error) {


      if (error.response) {

        setError(
          "Registration failed. Please check your details."
        );

      } else {

        setError(
          "Unable to connect to the server."
        );

      }

    }

  };



  return (

    <div className="auth-container">

      <Card>

        <Logo />


        <h2>Create User Account</h2>


        <p style={{ textAlign: "center", marginBottom: "20px" }}>
          Register to find support services on AbilityConnect
        </p>



        <Input
          label="Full Name"
          name="fullName"
          placeholder="Enter your full name"
          value={formData.fullName}
          onChange={handleChange}
        />



        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />



        <Input
          label="Phone Number"
          name="phone"
          placeholder="Enter your phone number"
          value={formData.phone}
          onChange={handleChange}
        />



        <Input
          label="Password"
          name="password"
          type="password"
          placeholder="Create a password"
          value={formData.password}
          onChange={handleChange}
        />



        <Input
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          placeholder="Confirm your password"
          value={formData.confirmPassword}
          onChange={handleChange}
        />



        {
          error && 
          <p className="error-message">
            {error}
          </p>
        }



        <Button
          text="Create Account"
          type="primary"
          onClick={handleSubmit}
        />


      </Card>

    </div>

  );

}


export default UserRegistration;