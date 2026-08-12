import { useEffect, useState } from "react";
import ProfessionalLayout from "../../components/professional/ProfessionalLayout";
import api from "../../api/api";

function Availability() {

    const [slots, setSlots] = useState([]);

    const [form, setForm] = useState({
        date: "",
        start_time: "",
        end_time: "",
    });

    useEffect(() => {
        fetchAvailability();
    }, []);

    const fetchAvailability = async () => {
        try {
            const response = await api.get("/professionals/availability/");

            console.log("Availability API:", JSON.stringify(response.data, null, 2));

            setSlots(response.data);

        } catch (error) {
            console.error(error);
        }
    };

    const addSlot = async () => {
        try {
            await api.post("/professionals/availability/", form);

            setForm({
                date: "",
                start_time: "",
                end_time: "",
            });

            fetchAvailability();

        } catch (error) {
            console.error(error);
        }
    };

    return (
        <ProfessionalLayout>

            <h1>Availability</h1>

            <br />

            <input
                type="date"
                value={form.date}
                onChange={(e) =>
                    setForm({
                        ...form,
                        date: e.target.value,
                    })
                }
            />

            <br /><br />

            <input
                type="time"
                value={form.start_time}
                onChange={(e) =>
                    setForm({
                        ...form,
                        start_time: e.target.value,
                    })
                }
            />

            <br /><br />

            <input
                type="time"
                value={form.end_time}
                onChange={(e) =>
                    setForm({
                        ...form,
                        end_time: e.target.value,
                    })
                }
            />

            <br /><br />

            <button onClick={addSlot}>
                Add Availability
            </button>

            <hr />

            <h2>My Slots</h2>

            {slots.length === 0 ? (
                <p>No availability added yet.</p>
            ) : (
                slots.map((slot) => (
                    <div
                        key={slot.id}
                        style={{
                            background: "#2f2f5a",
                            color: "white",
                            padding: "15px",
                            borderRadius: "10px",
                            marginBottom: "15px",
                        }}
                    >
                        <h3>{slot.date}</h3>

                        <p>
                            🕒 {slot.start_time.slice(0, 5)} - {slot.end_time.slice(0, 5)}
                        </p>
                    </div>
                ))
            )}

        </ProfessionalLayout>
    );
}

export default Availability;
