import { useCallback, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";

export default function AdminPage() {
  const { user, request } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");

  const loadAdmin = useCallback(async () => {
    const [statsData, usersData] = await Promise.all([
      request("GET", "/admin/stats"),
      request("GET", "/admin/users"),
    ]);
    setStats(statsData);
    setUsers(usersData);
  }, [request]);

  useEffect(() => {
    if (!user) return;
    loadAdmin().catch((err) => setMessage(err.message));
  }, [user, loadAdmin]);

  if (!user) return <Navigate to="/login" replace />;

  async function handleChange(method, url) {
    try {
      await request(method, url);
      await loadAdmin();
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <Layout title="Admin" message={message}>
      <div id="stats">
        {stats && (
          <>
            <p>
              Users: {stats.users}
              <br />
              Saved books: {stats.books}
            </p>
            <h3>Most saved books</h3>
            <ol>
              {stats.topBooks.map((b, idx) => (
                <li key={idx}>
                  {b.title} ({b.saves})
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
      <h3>Users</h3>
      <table id="users">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Books</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.books}</td>
              <td>
                <button
                  type="button"
                  className="block"
                  onClick={() => handleChange("PATCH", `/admin/users/${u._id}/block`)}
                >
                  {u.blocked ? "Unblock" : "Block"}
                </button>{" "}
                <button
                  type="button"
                  className="delete"
                  onClick={() => {
                    if (window.confirm(`Delete ${u.name} and their books?`)) {
                      handleChange("DELETE", `/admin/users/${u._id}`);
                    }
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  );
}
