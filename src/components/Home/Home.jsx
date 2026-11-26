import { NavLink } from "react-router";

export default function Home() {
  return (
    <div className="container">
      <h2>Welcome back to your book manager!</h2>
      <button>
        <NavLink to="/add-book">
          <p>Add a Book</p>
        </NavLink>
      </button>
      <button>
        <NavLink to="/my-books">
          <p>See all your books</p>
        </NavLink>
      </button>
    </div>
  );
}
