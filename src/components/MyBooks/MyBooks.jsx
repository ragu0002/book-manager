import { useOutletContext } from "react-router";
import BookList from "./BookList";

export default function MyBooks() {
  const { books } = useOutletContext();
  return <BookList books={books} />;
}
