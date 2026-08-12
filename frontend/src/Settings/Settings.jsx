import { useEffect, useState } from "react";
import api from "../api/api";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";

import "./Settings.css";

function Settings() {

    // =========================================
    // PROFILE STATE
    // =========================================

    const [profile, setProfile] = useState({
        full_name: "",
        email: "",
        phone: "",
        address: "",
        support: "",
        emergency: "",
    });


    // =========================================
    // PASSWORD STATE
    // =========================================

    const [password, setPassword] = useState({
        current_password: "",
        new_password: "",
        confirm_password: "",
    });


    // =========================================
    // GENERAL STATES
    // =========================================

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");


    // =========================================
    // PASSWORD STATES
    // =========================================

    const [passwordSaving, setPasswordSaving] = useState(false);

    const [passwordMessage, setPasswordMessage] = useState("");

    const [passwordError, setPasswordError] = useState("");


    // =========================================
    // FETCH PROFILE
    // =========================================

    const fetchProfile = async () => {

        try {

            const response = await api.get("/profile/");

            setProfile({
                full_name: response.data.full_name || "",
                email: response.data.email || "",
                phone: response.data.phone || "",
                address: response.data.address || "",
                support: response.data.support || "",
                emergency: response.data.emergency || "",
            });

        } catch (error) {

            console.error(
                "Error fetching profile:",
                error
            );

            setError(
                "Unable to load your profile."
            );

        } finally {

            setLoading(false);

        }
    };


    // =========================================
    // LOAD PROFILE
    // =========================================

    useEffect(() => {

        fetchProfile();

    }, []);


    // =========================================
    // HANDLE PROFILE INPUT
    // =========================================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setProfile((previous) => ({
            ...previous,
            [name]: value,
        }));

    };


    // =========================================
    // HANDLE PASSWORD INPUT
    // =========================================

    const handlePasswordChange = (e) => {

        const { name, value } = e.target;

        setPassword((previous) => ({
            ...previous,
            [name]: value,
        }));

    };


    // =========================================
    // SAVE PROFILE
    // =========================================

    const handleSave = async (e) => {

        e.preventDefault();

        setMessage("");
        setError("");
        setSaving(true);

        try {

            const response = await api.put(
                "/profile/",
                {
                    full_name: profile.full_name,
                    phone: profile.phone,
                    address: profile.address,
                    support: profile.support,
                    emergency: profile.emergency,
                }
            );

            setMessage(
                response.data.message ||
                "Settings saved successfully."
            );

        } catch (error) {

            console.error(
                "Error updating profile:",
                error
            );

            setError(
                error.response?.data?.error ||
                "Unable to save settings."
            );

        } finally {

            setSaving(false);

        }
    };


    // =========================================
    // CHANGE PASSWORD
    // =========================================

    const handleChangePassword = async () => {

        setPasswordMessage("");
        setPasswordError("");


        // Check empty fields

        if (
            !password.current_password ||
            !password.new_password ||
            !password.confirm_password
        ) {

            setPasswordError(
                "Please fill in all password fields."
            );

            return;
        }


        // Check password length

        if (password.new_password.length < 8) {

            setPasswordError(
                "New password must contain at least 8 characters."
            );

            return;
        }


        // Check password confirmation

        if (
            password.new_password !==
            password.confirm_password
        ) {

            setPasswordError(
                "New passwords do not match."
            );

            return;
        }


        try {

            setPasswordSaving(true);

            const response = await api.put(
                "/change-password/",
                {
                    current_password:
                        password.current_password,

                    new_password:
                        password.new_password,

                    confirm_password:
                        password.confirm_password,
                }
            );


            setPasswordMessage(
                response.data.message ||
                "Password changed successfully."
            );


            // Clear password fields

            setPassword({
                current_password: "",
                new_password: "",
                confirm_password: "",
            });

        } catch (error) {

            console.error(
                "Password change error:",
                error
            );

            setPasswordError(
                error.response?.data?.error ||
                "Unable to change password."
            );

        } finally {

            setPasswordSaving(false);

        }
    };


    // =========================================
    // LOADING
    // =========================================

    if (loading) {

        return (

            <div className="dashboard">

                <Sidebar />

                <div className="main-content">

                    <Topbar />

                    <div className="settings-loading">

                        Loading settings...

                    </div>

                </div>

            </div>

        );
    }


    // =========================================
    // PAGE
    // =========================================

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="main-content">

                <Topbar />

                <div className="settings-page">


                    {/* =================================
                        HEADER
                    ================================= */}

                    <div className="settings-header">

                        <h1>
                            Settings
                        </h1>

                        <p>
                            Manage your account and personal information.
                        </p>

                    </div>



                    <form
                        className="settings-form"
                        onSubmit={handleSave}
                    >


                        {/* =================================
                            ACCOUNT INFORMATION
                        ================================= */}

                        <div className="settings-card">

                            <div className="settings-card-header">

                                <h2>
                                    Account Information
                                </h2>

                                <p>
                                    Update your basic account details.
                                </p>

                            </div>


                            <div className="settings-grid">


                                {/* FULL NAME */}

                                <div className="settings-field">

                                    <label>
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        name="full_name"
                                        value={profile.full_name}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                    />

                                </div>



                                {/* EMAIL */}

                                <div className="settings-field">

                                    <label>
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        value={profile.email}
                                        disabled
                                    />

                                    <small>
                                        Email cannot be changed here.
                                    </small>

                                </div>



                                {/* PHONE */}

                                <div className="settings-field">

                                    <label>
                                        Phone Number
                                    </label>

                                    <input
                                        type="text"
                                        name="phone"
                                        value={profile.phone}
                                        onChange={handleChange}
                                        placeholder="Enter your phone number"
                                    />

                                </div>

                            </div>

                        </div>



                        {/* =================================
                            PERSONAL INFORMATION
                        ================================= */}

                        <div className="settings-card">

                            <div className="settings-card-header">

                                <h2>
                                    Personal Information
                                </h2>

                                <p>
                                    Keep your information up to date.
                                </p>

                            </div>


                            {/* ADDRESS */}

                            <div className="settings-field">

                                <label>
                                    Address
                                </label>

                                <textarea
                                    name="address"
                                    value={profile.address}
                                    onChange={handleChange}
                                    placeholder="Enter your address"
                                    rows="3"
                                />

                            </div>



                            {/* SUPPORT */}

                            <div className="settings-field">

                                <label>
                                    Support / Accessibility Needs
                                </label>

                                <input
                                    type="text"
                                    name="support"
                                    value={profile.support}
                                    onChange={handleChange}
                                    placeholder="Example: Wheelchair assistance"
                                />

                            </div>



                            {/* EMERGENCY */}

                            <div className="settings-field">

                                <label>
                                    Emergency Contact
                                </label>

                                <input
                                    type="text"
                                    name="emergency"
                                    value={profile.emergency}
                                    onChange={handleChange}
                                    placeholder="Emergency contact number"
                                />

                            </div>

                        </div>



                        {/* =================================
                            SECURITY
                        ================================= */}

                        <div className="settings-card">

                            <div className="settings-card-header">

                                <h2>
                                    Security
                                </h2>

                                <p>
                                    Change your password to keep your account secure.
                                </p>

                            </div>


                            <div className="password-form">


                                {/* CURRENT PASSWORD */}

                                <div className="settings-field">

                                    <label>
                                        Current Password
                                    </label>

                                    <input
                                        type="password"
                                        name="current_password"
                                        value={
                                            password.current_password
                                        }
                                        onChange={
                                            handlePasswordChange
                                        }
                                        placeholder="Enter your current password"
                                    />

                                </div>



                                {/* NEW PASSWORD */}

                                <div className="settings-field">

                                    <label>
                                        New Password
                                    </label>

                                    <input
                                        type="password"
                                        name="new_password"
                                        value={
                                            password.new_password
                                        }
                                        onChange={
                                            handlePasswordChange
                                        }
                                        placeholder="Enter your new password"
                                    />

                                    <small>
                                        Password must contain at least 8 characters.
                                    </small>

                                </div>



                                {/* CONFIRM PASSWORD */}

                                <div className="settings-field">

                                    <label>
                                        Confirm New Password
                                    </label>

                                    <input
                                        type="password"
                                        name="confirm_password"
                                        value={
                                            password.confirm_password
                                        }
                                        onChange={
                                            handlePasswordChange
                                        }
                                        placeholder="Confirm your new password"
                                    />

                                </div>



                                {/* PASSWORD ERROR */}

                                {passwordError && (

                                    <div className="settings-error">

                                        {passwordError}

                                    </div>

                                )}



                                {/* PASSWORD SUCCESS */}

                                {passwordMessage && (

                                    <div className="settings-success">

                                        {passwordMessage}

                                    </div>

                                )}



                                {/* CHANGE PASSWORD BUTTON */}

                                <div className="settings-actions">

                                    <button
                                        type="button"
                                        onClick={
                                            handleChangePassword
                                        }
                                        disabled={
                                            passwordSaving
                                        }
                                    >

                                        {passwordSaving
                                            ? "Changing Password..."
                                            : "Change Password"}

                                    </button>

                                </div>

                            </div>

                        </div>



                        {/* =================================
                            PROFILE MESSAGES
                        ================================= */}

                        {message && (

                            <div className="settings-success">

                                {message}

                            </div>

                        )}



                        {error && (

                            <div className="settings-error">

                                {error}

                            </div>

                        )}



                        {/* =================================
                            SAVE PROFILE BUTTON
                        ================================= */}

                        <div className="settings-actions">

                            <button
                                type="submit"
                                disabled={saving}
                            >

                                {saving
                                    ? "Saving..."
                                    : "Save Changes"}

                            </button>

                        </div>


                    </form>

                </div>

            </div>

        </div>

    );

}

export default Settings;