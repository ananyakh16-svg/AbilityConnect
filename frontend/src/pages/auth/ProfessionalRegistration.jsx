import "../../styles/auth.css";

import Card from "../../components/ui/Card/Card";
import Logo from "../../components/ui/Logo/Logo";
import Input from "../../components/ui/Input/Input";
import Button from "../../components/ui/Button/Button";

import { useState } from "react";


function ProfessionalRegistration() {

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    profession: "",
    qualification: "",
    experience: "",
  });


  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };


  return (

    <div className="auth-container">

      <Card>

        <Logo />


        <h2>
          Professional Registration
        </h2>


        <p style={{textAlign:"center", marginBottom:"20px"}}>
          Register as a service provider on AbilityConnect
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
          label="Profession"
          name="profession"
          placeholder="Eg: Physiotherapist"
          value={formData.profession}
          onChange={handleChange}
        />


        <Input
          label="Qualification"
          name="qualification"
          placeholder="Enter your qualification"
          value={formData.qualification}
          onChange={handleChange}
        />


        <Input
          label="Experience"
          name="experience"
          placeholder="Eg: 3 years"
          value={formData.experience}
          onChange={handleChange}
        />


        <Input
          label="Password"
          name="password"
          type="password"
          placeholder="Create password"
          value={formData.password}
          onChange={handleChange}
        />


        <Input
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          placeholder="Confirm password"
          value={formData.confirmPassword}
          onChange={handleChange}
        />


        <Button
          text="Create Professional Account"
          type="primary"
        />


      </Card>

    </div>

  );

}


export default ProfessionalRegistration;