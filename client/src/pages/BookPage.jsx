import { Fragment, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Layout from "../components/Layout";
import { AddToShelfButton, BookCard } from "../components/BookCard";
import { useAuth } from "../context/AuthContext";

export default function BookPage() {
  const { request } = useAuth();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id") || "";
  const [book, setBook] = useState(null);
  const [message, setMessage] = useState("Loading book...");

  useEffect(() => {
    let cancelled = false;
    setMessage("Loading book...");
    request("GET", `/search/work/${encodeURIComponent(id)}`)
      .then((data) => {
        if (!cancelled) {
          setBook(data);
          setMessage("");
        }
      })
      .catch((err) => {
        if (!cancelled) setMessage(err.message);
      });

    return () => {
      cancelled = true;
    };
  }, [id, request]);

  let openLibraryLabel = "View on Open Library";
  if (book?.access === "public") openLibraryLabel = "Read free on Open Library";
  if (book?.access === "borrowable") openLibraryLabel = "Borrow on Open Library";

  const descriptionLines = (book?.description || "No description available.").split("\n");

  return (
    <Layout title="Book" message={message}>
      <div id="book">
        {book && (
          <BookCard
            book={{
              olKey: book.olKey,
              title: book.title,
              author: book.author,
              year: book.year,
              coverId: book.coverId,
            }}
          >
            <p>
              {descriptionLines.map((line, idx) => (
                <Fragment key={idx}>
                  {idx > 0 && <br />}
                  {line}
                </Fragment>
              ))}
            </p>
            {book.subjects?.length > 0 && (
              <p className="meta">Subjects: {book.subjects.join(", ")}</p>
            )}
            <p>
              <a
                href={`https://openlibrary.org${book.olKey}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {openLibraryLabel}
              </a>
            </p>
            <AddToShelfButton
              book={{
                olKey: book.olKey,
                title: book.title,
                author: book.author,
                year: book.year,
                coverId: book.coverId,
              }}
              onMessage={setMessage}
            />
          </BookCard>
        )}
      </div>
    </Layout>
  );
}
