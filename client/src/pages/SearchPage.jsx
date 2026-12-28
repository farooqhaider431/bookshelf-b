import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Layout from "../components/Layout";
import { AddToShelfButton, BookCard } from "../components/BookCard";
import { useAuth } from "../context/AuthContext";

const TOPICS = [
  ["fiction", "Fiction"],
  ["fantasy", "Fantasy"],
  ["mystery", "Mystery"],
  ["science", "Science"],
  ["history", "History"],
  ["biography", "Biography"],
];

export default function SearchPage() {
  const { request } = useAuth();
  const location = useLocation();
  const [queryInput, setQueryInput] = useState("");
  const [heading, setHeading] = useState("");
  const [results, setResults] = useState([]);
  const [hasMore, setHasMore] = useState(false);
  const [message, setMessage] = useState("");

  const latestRef = useRef(0);
  const activeQueryRef = useRef("");
  const pageRef = useRef(1);

  const loadPage = useCallback(
    async (reqId, queryText, pageNum, append) => {
      setHasMore(false);
      setMessage("Loading books...");
      const books = await request(
        "GET",
        `/search?q=${encodeURIComponent(queryText)}&page=${pageNum}`
      );
      if (reqId !== latestRef.current) return;
      setMessage(
        books.length || pageNum > 1
          ? ""
          : "No books found. Try another title or author."
      );
      setResults((prev) => (append ? [...prev, ...books] : books));
      setHasMore(books.length >= 12);
    },
    [request]
  );

  const loadBooks = useCallback(
    (text, title) => {
      latestRef.current += 1;
      const reqId = latestRef.current;
      activeQueryRef.current = text;
      pageRef.current = 1;
      setHeading(title);
      setResults([]);
      return loadPage(reqId, text, 1, false);
    },
    [loadPage]
  );

  useEffect(() => {
    const topic = location.hash.slice(1) || "fiction";
    loadBooks(`subject:${topic}`, `Explore ${topic}`).catch((err) =>
      setMessage(err.message)
    );
  }, [location.hash, loadBooks]);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await loadBooks(queryInput, "Search results");
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function handleMore() {
    pageRef.current += 1;
    const nextPage = pageRef.current;
    try {
      await loadPage(latestRef.current, activeQueryRef.current, nextPage, true);
    } catch (err) {
      pageRef.current -= 1;
      setHasMore(true);
      setMessage(err.message);
    }
  }

  return (
    <Layout title="Search Books" message={message}>
      <form id="form" onSubmit={handleSubmit}>
        <input
          type="text"
          id="query"
          placeholder="Title or author"
          value={queryInput}
          onChange={(e) => setQueryInput(e.target.value)}
          required
        />{" "}
        <input type="submit" value="Search" />
      </form>
      <p>
        Explore:{" "}
        {TOPICS.map(([slug, label], idx) => (
          <span key={slug}>
            {idx > 0 ? " | " : null}
            <Link to={`/search#${slug}`}>{label}</Link>
          </span>
        ))}
      </p>
      <h3 id="heading">{heading}</h3>
      <div id="results">
        {results.map((book, idx) => (
          <BookCard key={`${book.olKey || book.title}-${idx}`} book={book}>
            <AddToShelfButton book={book} onMessage={setMessage} />
          </BookCard>
        ))}
      </div>
      <p>
        <button id="more" type="button" hidden={!hasMore} onClick={handleMore}>
          Load more
        </button>
      </p>
    </Layout>
  );
}
