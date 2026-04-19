import { useState } from "react";
import axios from "axios";

const allCars = [
  { name: "Falcon X", type: "SUV", price: 20000 },
  { name: "Speed Z", type: "Sedan", price: 15000 },
  { name: "Ranger Pro", type: "SUV", price: 18000 },
];

function App() {
  const [cars, setCars] = useState(allCars);
  const [compareCars, setCompareCars] = useState([]);
  const [input, setInput] = useState("");
  const [reply, setReply] = useState("");
  const [currency, setCurrency] = useState("INR");
  const [form, setForm] = useState({ model: "", city: "" });

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const sendMessage = async () => {
    const res = await axios.post(`${API_URL}/ai`, {
      message: input,
    });

    handleAction(res.data);
    setInput("");
  };

  const handleAction = (data) => {
    setReply(data.reply);

    // ✅ FILTER + Highlight
    if (data.action === "FILTER") {
      const filtered = allCars.filter(
        (c) =>
          c.type === data.type &&
          (!data.maxPrice || c.price * 80 <= data.maxPrice)
      );
      setCars(filtered);

      const section = document.getElementById("models");

      section.scrollIntoView({ behavior: "smooth" });

      section.style.transition = "all 0.3s";
      section.style.transform = "scale(1.05)";
      section.style.background = "#ffeeba";

      setTimeout(() => {
        section.style.transform = "scale(1)";
        section.style.background = "transparent";
      }, 2000);
    }

    // ✅ COMPARE
    if (data.action === "COMPARE") {
      setCompareCars([allCars[0], allCars[1]]);
      document
        .getElementById("compare")
        .scrollIntoView({ behavior: "smooth" });
    }

    // ✅ BOOK
    if (data.action === "BOOK") {
      setForm({ model: data.model, city: data.city });
      document
        .getElementById("booking")
        .scrollIntoView({ behavior: "smooth" });
    }

    // ✅ CURRENCY
    if (data.action === "CURRENCY") {
      setCurrency("USD");
    }

    // ✅ RECOMMEND (highlight first car)
    if (data.action === "RECOMMEND") {
      setCars([allCars[0]]);
      document
        .getElementById("models")
        .scrollIntoView({ behavior: "smooth" });
    }

    // ✅ CHEAPEST
    if (data.action === "CHEAPEST") {
      const cheapest = [...allCars].sort((a, b) => a.price - b.price)[0];
      setCars([cheapest]);

      document
        .getElementById("models")
        .scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div>
      <h1>🚗 DriveAI Motors</h1>

      {/* HERO */}
      <section>
        <h2>Welcome to Smart Car Buying</h2>
      </section>

      {/* MODELS */}
      <section id="models">
        <h2>Car Models</h2>
        {cars.map((car, i) => (
          <div key={i} style={{ border: "1px solid gray", margin: "10px" }}>
            <h3>{car.name}</h3>
            <p>Type: {car.type}</p>
            <p>
              Price:{" "}
              {currency === "USD"
                ? `$${car.price}`
                : `₹${car.price * 80}`}
            </p>
          </div>
        ))}
      </section>

      {/* COMPARE */}
      <section id="compare">
        <h2>Comparison Section</h2>

        {compareCars.length > 0 && (
          <table border="1">
            <thead>
              <tr>
                <th>Model</th>
                <th>Type</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {compareCars.map((car, i) => (
                <tr key={i}>
                  <td>{car.name}</td>
                  <td>{car.type}</td>
                  <td>{car.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {/* BOOKING */}
      <section id="booking">
        <h2>Book Test Drive</h2>
        <input placeholder="Model" value={form.model} readOnly />
        <input placeholder="City" value={form.city} readOnly />
      </section>

      {/* CHAT */}
      <div style={{ position: "fixed", bottom: 20, right: 20 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something..."
        />
        <button onClick={sendMessage}>Send</button>
        <p>{reply}</p>
      </div>
    </div>
  );
}

export default App;