import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";

export default function ResetPage() {
  const { request } = useAuth();
  const [searchParams] = useSearchParams();
  const resetToken = searchParams.get("token") || "";
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("Please wait...");
    try {
      const data = await request("POST", "/auth/reset", {
        token: resetToken,
        password,
      });
      setPassword("");
      setMessage(`${data.message}. You can sign in now.`);
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <Layout title="New Password" message={message}>
      <form id="form" onSubmit={handleSubmit}>
        <p>
          New password
          <br />
          <input
            type="password"
            id="password"
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </p>
        <input type="submit" value="Change password" />
      </form>
      <p>
        <Link to="/login">Go to sign in</Link>
      </p>
    </Layout>
  );
}
