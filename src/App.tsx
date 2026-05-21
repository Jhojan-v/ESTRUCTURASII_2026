import React, { useState } from "react";

function App() {

  // pila de libros (stack)
  const [books, setBooks] = useState([
    { name: "Book 1", isbn: "111", author: "Author 1", editorial: "Ed 1" },
    { name: "Book 2", isbn: "222", author: "Author 2", editorial: "Ed 2" }
  ]);

  const [name, setName] = useState("");
  const [isbn, setIsbn] = useState("");
  const [author, setAuthor] = useState("");
  const [editorial, setEditorial] = useState("");

  function addBook() {

    const newBook = {
      name: name,
      isbn: isbn,
      author: author,
      editorial: editorial
    };

    const temp = [...books];
    temp.push(newBook); // push = stack

    setBooks(temp);

    setName("");
    setIsbn("");
    setAuthor("");
    setEditorial("");
  }

  return (
    <div>

      <h1>Books Stack</h1>

      <h3>Add book</h3>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="ISBN"
        value={isbn}
        onChange={(e) => setIsbn(e.target.value)}
      />

      <input
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <input
        placeholder="Editorial"
        value={editorial}
        onChange={(e) => setEditorial(e.target.value)}
      />

      <button onClick={addBook}>Add</button>

      <h3>Stack</h3>

      {books.map((b, i) => (
        <div key={i}>
          {b.name} - {b.isbn} - {b.author} - {b.editorial}
        </div>
      ))}

    </div>
  );
}

export default App;