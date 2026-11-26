import "./booklist.css";
import { GiBookCover } from "react-icons/gi";
import { GiBookshelf } from "react-icons/gi";
import { Link } from "react-router";
import { useOutletContext } from "react-router";
export default function BookList({ books }) {
  const { setRead, fetchBooks } = useOutletContext();
  if (books) {
    <div className="container">
      <h1>There are no awalable books right now try again later!</h1>
    </div>;
  }
  return (
    <section>
      <div className="flex">
        <GiBookshelf />
        <h1>My Library</h1>
      </div>
      <div className="book-list">
        {books.map((book) => (
          <div key={book.id}>
            <div className="book-item">
              <div className="flex button-flex">
                <Link to={`/${book.id}/edit`} className="button read-button">
                  <p>Edit book</p>
                </Link>
              </div>
              <div className="image">
                <GiBookCover />
              </div>
              <div className="text">
                <div>
                  <p className={book.isread === true ? "read" : ""}>{book.isread === true ? "Read" : "Want to read"}</p>
                  <h2>{book.title}</h2>
                </div>
                <p>{book.author}</p>

                <button
                  className="read-button"
                  onClick={async () => {
                    const newRead = !book.isread;

                    try {
                      const response = await fetch(`http://localhost:3000/books/${book.id}`, {
                        method: "PUT",
                        headers: {
                          "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                          title: book.title,
                          author: book.author,
                          isread: newRead,
                        }),
                      });

                      if (!response.ok) {
                        throw new Error("Failed to update book");
                      }

                      setRead(newRead);
                      await fetchBooks();
                    } catch (error) {
                      console.error("Error updating book:", error);
                    }
                  }}
                >
                  <p>Mark as {book.isread === true ? "Want to read" : "Read"}</p>
                </button>
              </div>

              <Link to={`/${book.id}`} className="button">
                <p>Read more</p>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
