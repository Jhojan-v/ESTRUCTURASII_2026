import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const initialPeople = [
  { name: "Ana", amount: 120000, arrivalDate: "2026-05-27T08:15:00" },
  { name: "Luis", amount: 80000, arrivalDate: "2026-05-27T08:25:00" },
  { name: "Marta", amount: 150000, arrivalDate: "2026-05-27T08:40:00" }
];

function App() {
  const [people, setPeople] = useState(initialPeople);
  const [form, setForm] = useState({ name: "", amount: "" });

  const updateForm = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const addPerson = (event) => {
    event.preventDefault();
    setPeople([...people, { ...form, amount: Number(form.amount), arrivalDate: new Date().toISOString() }]);
    setForm({ name: "", amount: "" });
  };

  const queue = [...people].sort((a, b) => new Date(a.arrivalDate) - new Date(b.arrivalDate));

  return (
    <main>
      <h1>Cola del cajero</h1>
      <form onSubmit={addPerson}>
        <input name="name" placeholder="Nombre" value={form.name} onChange={updateForm} required />
        <input name="amount" type="number" placeholder="Monto a retirar" value={form.amount} onChange={updateForm} required />
        <button>Agregar persona</button>
      </form>

      <section>
        {queue.map((person, index) => (
          <article key={`${person.name}-${person.arrivalDate}`}>
            <strong>{index + 1}. {person.name}</strong>
            <span>Retiro: ${person.amount.toLocaleString()}</span>
            <small>Llegada: {new Date(person.arrivalDate).toLocaleString()}</small>
          </article>
        ))}
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
