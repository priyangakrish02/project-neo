import React, { useContext } from "react";
import { BookContext } from "../context/BookContext";
import { Link } from "react-router-dom";

export default function BookList() {
  const { books = [] } = useContext(BookContext); 

  return (
    <div>
      <h2>Books</h2>

      {books.map((book) => (
        <div key={book.id}>
          <Link to={`/book/${book.id}`}>{book.title}</Link>
        </div>
      ))}
    </div>
  );
}
