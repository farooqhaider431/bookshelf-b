import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { BookCard } from "../components/BookCard";
import { useAuth } from "../context/AuthContext";

export default function HomePage() {
  const { request } = useAuth();
  const [readers, setReaders] = useState([]);
  const [popular, setPopular] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let cancelled = false;

    request("GET", "/shelves")
      .then((data) => {
        if (!cancelled) setReaders(data);
      })
      .catch((err) => {
        if (!cancelled) setMessage(err.message);
      });

    request("GET", "/shelves/popular")
      .then((data) => {
        if (!cancelled) setPopular(data);
      })
      .catch((err) => {
        if (!cancelled) setMessage(err.message);
      });

    return () => {
      cancelled = true;
    };
  }, [request]);

  return (
    <Layout title="Home" message={message}>
      <p>Keep a list of the books you want to read, are reading and have read.</p>
      <h3>Popular here</h3>
      <div id="popular">
        {popular.length ? (
          popular.map((b) => (
            <BookCard key={b.olKey || b._id || b.title} book={b}>
              Saved by {b.saves} {b.saves === 1 ? "reader" : "readers"}
            </BookCard>
          ))
        ) : (
          <p>Nothing yet.</p>
        )}
      </div>
      <h3>Public shelves</h3>
      <ul id="shelves">
        {readers.length ? (
          readers.map((r) => (
            <li key={r._id}>
              <Link to={`/public?id=${encodeURIComponent(r._id)}`}>{r.name}</Link>
            </li>
          ))
        ) : (
          <li>No public shelves yet.</li>
        )}
      </ul>
    </Layout>
  );
}
