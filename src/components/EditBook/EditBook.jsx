import { useOutletContext, useParams, useNavigate, Link } from "react-router";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
const updateBookSchema = z.object({
  title: z.string(),
  author: z.string(),
  isread: z.boolean(),
});
export default function EditBook() {
  const id = Number(useParams().id);
  const { books, fetchBooks } = useOutletContext();
  const book = books.find((book) => book.id === id);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(updateBookSchema),
    defaultValues: {
      title: book?.title ?? "",
      author: book?.author ?? "",
      isread: book?.isread ?? false,
    },
  });
  const navigate = useNavigate();
  const onSubmit = async (data) => {
    try {
      const response = await fetch(`http://localhost:3000/books/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Could not update book");
      }
      await fetchBooks();
      navigate(`/${book.id}`);
    } catch (error) {
      console.error("Error updating book:", error);
    }
  };
  const handleDelete = async () => {
    try {
      const response = await fetch(`http://localhost:3000/books/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Could not delete book");
      }

      await fetchBooks();
      navigate("/");
    } catch (error) {
      console.error("Error deleting book:", error);
    }
  };
  if (!book) {
    return (
      <div className="container">
        <Link to="/" className="button">
          <p>Back</p>
        </Link>
        <p>Book not found.</p>
      </div>
    );
  }
  return (
    <>
      <div className="container">
        <div className="flex button-flex">
          <Link to="/" className="button">
            <p>Cancel</p>
          </Link>
        </div>
        <h2>{`Edit ${book.title}`}</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div>
            <p>Edit title</p>
            {errors.title && <p>{errors.title.message}</p>}
            <input type="text" id="title" name="title" {...register("title")} defaultValue={book.title} />
          </div>
          <div>
            <p>Edit author</p>
            <input type="text" id="author" name="author" defaultValue={book.author} {...register("author")} />
          </div>
          <div className="checkbox">
            <input type="checkbox" id="isread" name="scales" {...register("isread")} />
            <label htmlFor="isread">I have already read this book.</label>
          </div>
          <button type="submit">Save changes</button>
          <button className="delete" type="button" onClick={handleDelete}>
            Delete book
          </button>
        </form>
      </div>
    </>
  );
}
