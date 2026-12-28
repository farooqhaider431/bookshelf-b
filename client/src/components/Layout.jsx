import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function NavLink({ to, aliases = [], children }) {
  const { pathname } = useLocation();
  const isCurrent = pathname === to || aliases.includes(pathname);
  return (
    <Link to={to} className={isCurrent ? "current" : undefined}>
      {children}
    </Link>
  );
}

export default function Layout({ title, message, children }) {
  const { user, logout } = useAuth();

  useEffect(() => {
    document.title = `${title} - My Bookshelf`;
  }, [title]);

  return (
    <div id="wrapper">
      <div id="header">
        <h1>My Bookshelf</h1>
        <p>a personal reading list</p>
        <div id="menu">
          <NavLink to="/" aliases={["/index.html"]}>Home</NavLink>
          <NavLink to="/search" aliases={["/search.html"]}>Search</NavLink>
          {user && (
            <>
              <NavLink to="/shelf" aliases={["/shelf.html"]}>My Shelf</NavLink>
              <NavLink to="/profile" aliases={["/profile.html"]}>Profile</NavLink>
            </>
          )}
          {user && user.role === "admin" && (
            <NavLink to="/admin" aliases={["/admin.html"]}>Admin</NavLink>
          )}
          {!user && (
            <>
              <NavLink to="/login" aliases={["/login.html"]}>Sign In</NavLink>
              <NavLink to="/signup" aliases={["/signup.html"]}>Sign Up</NavLink>
            </>
          )}
        </div>
      </div>

      <div id="content">
        <h2>{title}</h2>
        <div id="message">
          {message ? <p className="notice">{message}</p> : null}
        </div>
        {children}
      </div>

      <div id="sidebar">
        {user ? (
          <div className="box">
            <h3>Welcome, {user.name}</h3>
            <a
              href="#logout"
              id="logout"
              onClick={(e) => {
                e.preventDefault();
                logout();
              }}
            >
              Sign out
            </a>
          </div>
        ) : (
          <div className="box">
            <h3>Your shelf</h3>
            <p>
              <Link to="/signup">Create an account</Link> to save books.
            </p>
          </div>
        )}
        <div className="box">
          <h3>About</h3>
          <p>Search for a book, add it to your shelf, then rate it and write notes.</p>
        </div>
      </div>

      <div id="footer">My Bookshelf, 2026. Book data from Open Library.</div>
    </div>
  );
}
