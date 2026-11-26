import { StrictMode } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import AddBook from "./components/AddBook/AddBook.jsx";
import MyBooks from "./components/MyBooks/MyBooks.jsx";
import Home from "./components/Home/Home.jsx";
import BookDetail from "./components/BookDetail/BookDetail.jsx";
import EditBook from "./components/EditBook/EditBook.jsx";
import NotFoundPage from "./components/NotFoundPage/NotFoundPage.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<MyBooks />}></Route>
          <Route path="/add-book" element={<AddBook />}></Route>
          <Route path=":id" element={<BookDetail />}></Route>
          <Route path=":id/edit" element={<EditBook />}></Route>
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
