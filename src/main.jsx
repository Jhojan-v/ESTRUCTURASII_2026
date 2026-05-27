import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const initialBooks = [
  { name: "Clean Code", isbn: "9780132350884", author: "Robert C. Martin", editorial: "Prentice Hall" },
  { name: "Eloquent JavaScript", isbn: "9781593279509", author: "Marijn Haverbeke", editorial: "No Starch Press" },
  { name: "You Don't Know JS", isbn: "9781491904244", author: "Kyle Simpson", editorial: "O'Reilly" }
];

function App() {
  const [books, setBooks] = useState(initialBooks);
  const [form, setForm] = useState({ name: "", isbn: "", author: "", editorial: "" });

  const updateForm = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const addBook = (event) => {
    event.preventDefault();
    setBooks([form, ...books]);
    setForm({ name: "", isbn: "", author: "", editorial: "" });
  };

  return (
    <main>
      <h1>Stack de libros</h1>
      <form onSubmit={addBook}>
        <input name="name" placeholder="Nombre" value={form.name} onChange={updateForm} required />
        <input name="isbn" placeholder="ISBN" value={form.isbn} onChange={updateForm} required />
        <input name="author" placeholder="Autor" value={form.author} onChange={updateForm} required />
        <input name="editorial" placeholder="Editorial" value={form.editorial} onChange={updateForm} required />
        <button>Agregar libro</button>
      </form>

      <section>
        {books.map((book, index) => (
          <article key={`${book.isbn}-${index}`}>
            <strong>{index === 0 ? "Tope: " : ""}{book.name}</strong>
            <span>{book.author}</span>
            <span>{book.editorial}</span>
            <small>ISBN: {book.isbn}</small>
          </article>
        ))}
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
