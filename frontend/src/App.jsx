import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import UserRegistration from "./pages/auth/UserRegistration";
import ProfessionalRegistration from "./pages/auth/ProfessionalRegistration";

import UserProfile from "./pages/user/UserProfile";
import ProfessionalProfile from "./pages/professional/ProfessionalProfile";
import SearchServices from "./pages/user/SearchServices";
import ProviderProfile from "./pages/user/ProviderProfile";
import BookAppointment from "./pages/user/BookAppointment";
import MyAppointments from "./pages/user/MyAppointments";
import UserTherapyNote from "./pages/user/UserTherapyNote";

import Dashboard from "./pages/dashboard/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home/Home";

import ProfessionalDashboard from "./pages/professional/ProfessionalDashboard";
import ProfessionalAppointments from "./pages/professional/ProfessionalAppointments";
import ProfessionalTherapyNote from "./pages/professional/ProfessionalTherapyNote";
import Availability from "./pages/professional/Availability";
import Patients from "./pages/professional/Patients";
import Reviews from "./pages/professional/Reviews";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageProfessionals from "./pages/admin/ManageProfessionals";
import Verification from "./pages/admin/Verification";
import AdminAppointments from "./pages/admin/AdminAppointments";
import Analytics from "./pages/admin/Analytics";
import Reports from "./pages/admin/Reports";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminAccessiblePlaces from "./pages/admin/AdminAccessiblePlaces";

import Community from "./community/Community";
import Settings from "./settings/Settings";

import AccessiblePlaces from "./accessibility/AccessiblePlaces";


function App() {
    return (
        <BrowserRouter>

            <Routes>

                {/* HOME */}

                <Route
                    path="/"
                    element={<Home />}
                />


                {/* AUTH */}

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/register/user"
                    element={<UserRegistration />}
                />

                <Route
                    path="/register/professional"
                    element={<ProfessionalRegistration />}
                />

                <Route
                    path="/forgot-password"
                    element={<ForgotPassword />}
                />


                {/* USER DASHBOARD */}

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/user/profile"
                    element={
                        <ProtectedRoute>
                            <UserProfile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/search-services"
                    element={
                        <ProtectedRoute>
                            <SearchServices />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/provider/:id"
                    element={
                        <ProtectedRoute>
                            <ProviderProfile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/book-appointment/:id"
                    element={
                        <ProtectedRoute>
                            <BookAppointment />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/user/appointments"
                    element={
                        <ProtectedRoute>
                            <MyAppointments />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/appointments"
                    element={
                        <ProtectedRoute>
                            <MyAppointments />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/user/appointments/:id/therapy-note"
                    element={
                        <ProtectedRoute>
                            <UserTherapyNote />
                        </ProtectedRoute>
                    }
                />


                {/* PROFESSIONAL */}

                <Route
                    path="/professional/profile"
                    element={
                        <ProtectedRoute>
                            <ProfessionalProfile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/professional/dashboard"
                    element={
                        <ProtectedRoute>
                            <ProfessionalDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/professional/appointments"
                    element={
                        <ProtectedRoute>
                            <ProfessionalAppointments />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/professional/appointments/:id/therapy-note"
                    element={
                        <ProtectedRoute>
                            <ProfessionalTherapyNote />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/professional/availability"
                    element={
                        <ProtectedRoute>
                            <Availability />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/professional/patients"
                    element={
                        <ProtectedRoute>
                            <Patients />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/professional/reviews"
                    element={
                        <ProtectedRoute>
                            <Reviews />
                        </ProtectedRoute>
                    }
                />


                {/* ADMIN DASHBOARD */}

                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedRoute>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/users"
                    element={
                        <ProtectedRoute>
                            <ManageUsers />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/professionals"
                    element={
                        <ProtectedRoute>
                            <ManageProfessionals />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/verification"
                    element={
                        <ProtectedRoute>
                            <Verification />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/appointments"
                    element={
                        <ProtectedRoute>
                            <AdminAppointments />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/analytics"
                    element={
                        <ProtectedRoute>
                            <Analytics />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/reports"
                    element={
                        <ProtectedRoute>
                            <Reports />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/settings"
                    element={
                        <ProtectedRoute>
                            <AdminSettings />
                        </ProtectedRoute>
                    }
                />

                {/* ADMIN ACCESSIBLE PLACES */}

                <Route
                    path="/admin/accessible-places"
                    element={
                        <ProtectedRoute>
                            <AdminAccessiblePlaces />
                        </ProtectedRoute>
                    }
                />


                {/* USER ACCESSIBLE PLACES */}

                <Route
                    path="/accessible-places"
                    element={
                        <ProtectedRoute>
                            <AccessiblePlaces />
                        </ProtectedRoute>
                    }
                />


                {/* COMMUNITY */}

                <Route
                    path="/community"
                    element={
                        <ProtectedRoute>
                            <Community />
                        </ProtectedRoute>
                    }
                />


                {/* SETTINGS */}

                <Route
                    path="/settings"
                    element={
                        <ProtectedRoute>
                            <Settings />
                        </ProtectedRoute>
                    }
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;