import { useOutletContext, useParams } from "react-router";
import { Link } from "react-router";
import { GiBookCover } from "react-icons/gi";
export default function BookDetail() {
  const id = Number(useParams().id);
  const { books } = useOutletContext();
  const book = books.find((book) => book.id === id);
  if (!book) {
    return (
      <div className="container">
        <div className="flex button-flex">
          <Link to="/" className="button">
            <p>Back</p>
          </Link>
        </div>
        <p>Book not found.</p>
      </div>
    );
  }
  return (
    <>
      <div className="container">
        <div className="flex button-flex">
          <Link to="/" className="button">
            <p>Back</p>
          </Link>
        </div>
        <div className="image">
          <GiBookCover />
        </div>
        <h1>{book.title}</h1>
        <p>{book.isread === true ? `Status: Read` : `Status: Want to read`}</p>
        <p>{book.author}</p>
      </div>
    </>
  );
}
