import z from "zod";
import "./addbook.css";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router";
import { useOutletContext } from "react-router";
import { MdOutlineCancel } from "react-icons/md";
import { Link } from "react-router";
const bookSchema = z.object({
  title: z.string().min(2, "Title must have minimum two letters."),
  author: z
    .string()
    .min(2, "Author must have minimum two letters.")
    .regex(/^[\p{L}\s'-]+$/u, "Please enter a valid name."),
  isread: z.boolean(),
});

export default function AddBook() {
  const { fetchBooks } = useOutletContext();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(bookSchema),
    defaultValues: {
      title: "",
      author: "",
      isread: false,
    },
  });
  const navigate = useNavigate();
  const onSubmit = async (data) => {
    try {
      const response = await fetch("http://localhost:3000/books", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error("Could not create book");
      }
      const newBook = await response.json();

      console.log("New book ID:", newBook.id);
      console.log("Created book:", newBook);

      await fetchBooks();
      navigate(`/${newBook.id}`);
    } catch (error) {
      console.error("Error creating book:", error);
    }
    console.log(data);
  };
  return (
    <div className="container">
      <Link to="/">
        <MdOutlineCancel />
      </Link>
      <h2>Add a book to your library</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <p>Enter the title of the book</p>
          {errors.title && <p>{errors.title.message}</p>}
          <input type="text" id="title" name="title" {...register("title")} />
        </div>
        <div>
          <p>Enter the author of the book</p>
          {errors.author && <p>{errors.author.message}</p>}
          <input type="text" id="author" name="author" {...register("author")} />
        </div>
        <div className="checkbox">
          <input type="checkbox" id="isread" name="scales" {...register("isread")} />
          <label htmlFor="isread">I have already read this book.</label>
        </div>
        <button type="submit">Add book</button>
      </form>
    </div>
  );
}
