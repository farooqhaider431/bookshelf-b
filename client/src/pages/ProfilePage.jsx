import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
  const { user, updateUser, request } = useAuth();
  const [name, setName] = useState("");
  const [shelfPublic, setShelfPublic] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    request("GET", "/me")
      .then((me) => {
        if (!cancelled) {
          setName(me.name || "");
          setShelfPublic(Boolean(me.shelfPublic));
        }
      })
      .catch((err) => {
        if (!cancelled) setMessage(err.message);
      });

    return () => {
      cancelled = true;
    };
  }, [user, request]);

  if (!user) return <Navigate to="/login" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("Please wait...");
    try {
      const me = await request("PUT", "/me", {
        name,
        shelfPublic,
        currentPassword,
        newPassword,
      });
      updateUser({ name: me.name });
      setCurrentPassword("");
      setNewPassword("");
      setMessage("Saved.");
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <Layout title="My Profile" message={message}>
      <form id="form" onSubmit={handleSubmit}>
        <p>
          Name
          <br />
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </p>
        <p>
          <label>
            <input
              type="checkbox"
              id="shelfPublic"
              checked={shelfPublic}
              onChange={(e) => setShelfPublic(e.target.checked)}
            />{" "}
            Make my shelf public (notes stay private)
          </label>
        </p>
        <p>
          Current password (only to change password)
          <br />
          <input
            type="password"
            id="currentPassword"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
        </p>
        <p>
          New password
          <br />
          <input
            type="password"
            id="newPassword"
            minLength={6}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </p>
        <input type="submit" value="Save changes" />
      </form>
    </Layout>
  );
}
