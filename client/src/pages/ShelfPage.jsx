import { useCallback, useEffect, useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import Layout from "../components/Layout";
import { BookCard } from "../components/BookCard";
import { useAuth } from "../context/AuthContext";

const LABELS = {
  want: "Want to read",
  reading: "Reading",
  read: "Read",
};

function ShelfBookItem({ book, onSave, onRemove }) {
  const [status, setStatus] = useState(book.status || "want");
  const [rating, setRating] = useState(book.rating || 0);
  const [notes, setNotes] = useState(book.notes || "");

  useEffect(() => {
    setStatus(book.status || "want");
    setRating(book.rating || 0);
    setNotes(book.notes || "");
  }, [book]);

  return (
    <BookCard book={book}>
      Status:{" "}
      <select
        className="status"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        {Object.entries(LABELS).map(([key, label]) => (
          <option key={key} value={key}>
            {label}
          </option>
        ))}
      </select>{" "}
      Rating:{" "}
      <select
        className="rating"
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
      >
        <option value={0}>Not rated</option>
        {[1, 2, 3, 4, 5].map((i) => (
          <option key={i} value={i}>
            {i} of 5
          </option>
        ))}
      </select>
      <textarea
        rows={2}
        maxLength={2000}
        placeholder="Your notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
      <button
        type="button"
        className="save"
        onClick={() => onSave(book._id, { status, rating, notes })}
      >
        Save changes
      </button>{" "}
      <button
        type="button"
        className="remove"
        onClick={() => onRemove(book._id)}
      >
        Remove
      </button>
    </BookCard>
  );
}

export default function ShelfPage() {
  const { user, request } = useAuth();
  const location = useLocation();
  const [books, setBooks] = useState([]);
  const [message, setMessage] = useState("");

  const filter = location.hash.slice(1) || "all";

  const loadBooks = useCallback(async () => {
    const data = await request("GET", "/books");
    setBooks(data);
  }, [request]);

  useEffect(() => {
    if (!user) return;
    loadBooks().catch((err) => setMessage(err.message));
  }, [user, loadBooks]);

  if (!user) return <Navigate to="/login" replace />;

  const filtered = books.filter(
    (b) => filter === "all" || b.status === filter
  );

  async function handleSave(id, payload) {
    try {
      await request("PUT", `/books/${id}`, payload);
      await loadBooks();
      setMessage("Saved.");
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function handleRemove(id) {
    if (!window.confirm("Remove this book?")) return;
    try {
      await request("DELETE", `/books/${id}`);
      await loadBooks();
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <Layout title="My Shelf" message={message}>
      <p>
        <Link to="/shelf#all">All</Link> |{" "}
        <Link to="/shelf#want">Want to read</Link> |{" "}
        <Link to="/shelf#reading">Reading</Link> |{" "}
        <Link to="/shelf#read">Read</Link>
      </p>
      <div id="books">
        {filtered.length ? (
          filtered.map((book) => (
            <ShelfBookItem
              key={book._id}
              book={book}
              onSave={handleSave}
              onRemove={handleRemove}
            />
          ))
        ) : (
          <p>
            No books here yet. <Link to="/search">Search for one</Link>.
          </p>
        )}
      </div>
    </Layout>
  );
}
