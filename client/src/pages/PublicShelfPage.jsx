import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Layout from "../components/Layout";
import { BookCard } from "../components/BookCard";
import { useAuth } from "../context/AuthContext";

const STATUS_LABELS = {
  want: "Want to read",
  reading: "Reading",
  read: "Read",
};

export default function PublicShelfPage() {
  const { request } = useAuth();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id") || "";
  const [shelf, setShelf] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let cancelled = false;
    request("GET", `/shelves/${encodeURIComponent(id)}`)
      .then((data) => {
        if (!cancelled) {
          setShelf(data);
          setMessage(`Shelf of ${data.name}`);
        }
      })
      .catch((err) => {
        if (!cancelled) setMessage(err.message);
      });

    return () => {
      cancelled = true;
    };
  }, [id, request]);

  return (
    <Layout title="Public Shelf" message={message}>
      <div id="books">
        {shelf &&
          (shelf.books.length ? (
            shelf.books.map((b, idx) => {
              const status = STATUS_LABELS[b.status] || "";
              const rating = b.rating ? `, rated ${b.rating} of 5` : "";
              return (
                <BookCard key={b._id || b.olKey || idx} book={b}>
                  {status + rating}
                </BookCard>
              );
            })
          ) : (
            <p>This shelf is empty.</p>
          ))}
      </div>
    </Layout>
  );
}
