import React, { useContext, useState } from "react";
import { BookContext } from "../context/BookContext";
import { useParams, useHistory } from "react-router-dom";

export default function UpdateAvailability() {
  const { id } = useParams();
  const history = useHistory();
  const { books = [], updateAvailability } = useContext(BookContext);

  // find book first
  const book = books.find((b) => b.id === id);

  // ✅ Hook must be called unconditionally
  const [status, setStatus] = useState(
    book ? book.availability : "Available"
  );

  // ✅ conditional return AFTER hooks
  if (!book) {
    return null;
  }

  const handleUpdate = () => {
    updateAvailability(id, status);
    history.push(`/book/${id}`);
  };

  return (
    <div>
      <h2>{book.title}</h2>

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="Available">Available</option>
        <option value="Checked Out">Checked Out</option>
      </select>

      <button onClick={handleUpdate}>Update Availability</button>
    </div>
  );
}
