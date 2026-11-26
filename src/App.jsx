import { Outlet } from "react-router";
import "./App.css";
import Header from "./components/Header/Header";
import { useState, useEffect } from "react";

function App() {
  const [books, setBooks] = useState([]);
  const [read, setRead] = useState(false);

  const fetchBooks = async () => {
    try {
      const response = await fetch("http://localhost:3000/books");

      if (!response.ok) {
        throw new Error("Failed to fetch books");
      }

      const data = await response.json();
      setBooks(data);
    } catch (error) {
      console.error("FETCH ERROR:", error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);
  return (
    <>
      <Header />

      <Outlet context={{ books, fetchBooks, setRead, read }} />
    </>
  );
}

export default App;
