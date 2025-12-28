import React, { useContext } from "react";
import { BookContext } from "../context/BookContext";
import { useParams, Link } from "react-router-dom";

export default function BookDetails() {
  const { books = [] } = useContext(BookContext);
  const { id } = useParams();

  const book = books.find((b) => b.id === id);
  if (!book) return null;

  return (
    <div>
      <h2>{book.title}</h2>
      <p>Author: {book.author}</p>
      <p>Availability: {book.availability}</p>

      <Link to={`/update/${book.id}`}>Update Availability</Link>
    </div>
  );
}
