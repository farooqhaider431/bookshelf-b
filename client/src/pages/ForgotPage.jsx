import { useState } from "react";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";

export default function ForgotPage() {
  const { request } = useAuth();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("Please wait...");
    try {
      const data = await request("POST", "/auth/forgot", { email });
      setMessage(data.message);
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <Layout title="Forgot Password" message={message}>
      <form id="form" onSubmit={handleSubmit}>
        <p>
          Email
          <br />
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </p>
        <input type="submit" value="Send reset link" />
      </form>
    </Layout>
  );
}
