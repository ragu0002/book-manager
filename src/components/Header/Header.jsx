import { NavLink } from "react-router";
import "./header.css";
export default function Header() {
  return (
    <nav className="header">
      <li>
        <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
          <p>Home</p>
        </NavLink>
      </li>
      <li>
        <NavLink to="/add-book" className={({ isActive }) => (isActive ? "active" : "")}>
          <p>Add Book</p>
        </NavLink>
      </li>
    </nav>
  );
}
