import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/api";
import "../../styles/BookAppointment.css";
import Sidebar from "../../components/dashboard/Sidebar";
import Topbar from "../../components/dashboard/Topbar";

import {
  CalendarDays,
  Check,
  Clock3,
  Home,
  Hospital,
} from "lucide-react";

function BookAppointment() {

  const { id } = useParams();

  const professionalId = id;

  const [provider, setProvider] = useState(null);

  const [slots, setSlots] = useState([]);

  const [selectedSlot, setSelectedSlot] = useState(null);

  const [loading, setLoading] = useState(true);

  const [booking, setBooking] = useState(false);

  const [serviceType, setServiceType] = useState("clinic");

  const [address, setAddress] = useState("");

  useEffect(() => {

    if (!professionalId) return;

    fetchProvider();

    fetchSlots();

  }, [professionalId]);

  const fetchProvider = async () => {

    try {

      const response = await api.get(
        `/professionals/${professionalId}/`
      );

      setProvider(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  const fetchSlots = async () => {

    try {

      const response = await api.get(
        `/professionals/${professionalId}/availability/`,
        {
          skipAuth: true,
        }
      );

      setSlots(response.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  const bookAppointment = async () => {

    if (!selectedSlot) {

      alert("Please select a slot");

      return;

    }

    if (
      serviceType === "home" &&
      address.trim() === ""
    ) {

      alert("Please enter your home address.");

      return;

    }

    try {

      setBooking(true);

      await api.post("/appointments/", {

        professional: professionalId,

        appointment_date: selectedSlot.date,

        appointment_time: selectedSlot.start_time,

        reason: "",

        service_type: serviceType,

        service_address:
          serviceType === "home"
            ? address
            : "",

      });

      alert("Appointment booked successfully!");

      setSelectedSlot(null);

      setAddress("");

      fetchSlots();

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.error ||
        "Booking failed."
      );

    } finally {

      setBooking(false);

    }

  };

  if (loading) {

    return (

      <div className="dashboard">

        <Sidebar />

        <div className="main-content">

          <Topbar />

          <main className="booking-container">

            <p className="booking-state">

              Loading available slots...

            </p>

          </main>

        </div>

      </div>

    );

  }

  return (

    <div className="dashboard">

      <Sidebar />

      <div className="main-content">

        <Topbar />

        <main className="booking-container">

          <section className="booking-panel">

            <div className="booking-heading">

              <div className="booking-heading-icon">

                <CalendarDays size={24} />

              </div>

              <div>

                <h1>Book Appointment</h1>

                <p>Select your preferred appointment type.</p>

              </div>

            </div>

            <div className="service-type-box">

              <h3>Select Service Type</h3>

              <label className="service-option">

                <input
                  type="radio"
                  value="clinic"
                  checked={serviceType === "clinic"}
                  onChange={(e) =>
                    setServiceType(e.target.value)
                  }
                />

                <Hospital size={18} />

                Clinic Visit

              </label>

              {provider?.offers_home_visit && (

                <label className="service-option">

                  <input
                    type="radio"
                    value="home"
                    checked={serviceType === "home"}
                    onChange={(e) =>
                      setServiceType(e.target.value)
                    }
                  />

                  <Home size={18} />

                  Home Visit

                </label>

              )}

            </div>

            {serviceType === "home" &&
              provider?.offers_home_visit && (

                <div
                  style={{
                    marginTop: "20px",
                  }}
                >

                  <p>

                    <strong>Home Visit Fee:</strong>

                    {" "}₹{provider.home_visit_fee}

                  </p>

                  <p>

                    <strong>Service Area:</strong>

                    {" "}

                    {provider.service_area}

                  </p>

                  <textarea

                    className="home-address"

                    placeholder="Enter your complete home address"

                    value={address}

                    onChange={(e) =>
                      setAddress(e.target.value)
                    }

                  />

                </div>

              )}

            {slots.length === 0 ? (

              <p className="booking-state">

                No available slots.

              </p>

            ) : (

              <div className="slot-grid">

                {slots.map((slot) => {

                  const isSelected =
                    selectedSlot?.id === slot.id;

                  return (

                    <button

                      key={slot.id}

                      className={`slot-button ${isSelected ? "selected" : ""}`}

                      onClick={() =>
                        setSelectedSlot(slot)
                      }

                    >

                      <span className="slot-date">

                        <CalendarDays size={16} />

                        {slot.date}

                      </span>

                      <span className="slot-time">

                        <Clock3 size={16} />

                        {slot.start_time.slice(0, 5)}

                        {" - "}

                        {slot.end_time.slice(0, 5)}

                      </span>

                      {isSelected && (
                        <Check size={18} />
                      )}

                    </button>

                  );

                })}

              </div>

            )}

            <button

              className="book-btn"

              onClick={bookAppointment}

              disabled={!selectedSlot || booking}

            >

              {booking
                ? "Booking..."
                : "Confirm Appointment"}

            </button>

          </section>

        </main>

      </div>

    </div>

  );

}

export default BookAppointment;