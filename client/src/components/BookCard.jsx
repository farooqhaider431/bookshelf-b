import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function BookCard({ book, children }) {
  const match = /^\/works\/(OL\d+W)$/.exec(book.olKey || "");

  return (
    <div className="book">
      {book.coverId ? (
        <img
          className="cover"
          alt="Book cover"
          src={`https://covers.openlibrary.org/b/id/${Number(book.coverId)}-M.jpg`}
        />
      ) : (
        <div className="cover" />
      )}
      <div className="details">
        <h3>
          {match ? (
            <Link to={`/book?id=${match[1]}`}>{book.title}</Link>
          ) : (
            book.title
          )}
        </h3>
        <p className="meta">
          by {book.author}
          {book.year ? `, ${book.year}` : ""}
        </p>
        {children}
      </div>
    </div>
  );
}

export function AddToShelfButton({ book, onMessage }) {
  const { user, request } = useAuth();
  const [added, setAdded] = useState(false);

  if (!user) {
    return <Link to="/login">Sign in to add</Link>;
  }

  async function handleAdd() {
    try {
      await request("POST", "/books", book);
      setAdded(true);
    } catch (err) {
      if (onMessage) {
        onMessage(
          err.message === "That already exists"
            ? "That book is already on your shelf."
            : err.message
        );
      }
    }
  }

  return (
    <button type="button" onClick={handleAdd} disabled={added}>
      {added ? "Added" : "Add to shelf"}
    </button>
  );
}
