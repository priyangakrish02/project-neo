import React, { createContext, useState } from "react";

export const BookContext = createContext({
  books: [],
  addBook: () => {},
  updateAvailability: () => {},
});

export const BookProvider = ({ children }) => {
  const [books, setBooks] = useState([]);

  const addBook = (title, author) => {
    setBooks((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        title,
        author,
        availability: "Available",
      },
    ]);
  };

  const updateAvailability = (id, availability) => {
    setBooks((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, availability } : b
      )
    );
  };

  return (
    <BookContext.Provider value={{ books, addBook, updateAvailability }}>
      {children}
    </BookContext.Provider>
  );
};