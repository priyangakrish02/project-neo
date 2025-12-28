import React, { useState, useContext } from "react";
import { BookContext } from "../context/BookContext";
import { useHistory } from "react-router-dom";

export default function AddBook() {
  const { addBook } = useContext(BookContext);
  const history = useHistory();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addBook(title, author);
    history.push("/");
  };

  return (
    <div>
      <h2>Add New Book</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Book Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
