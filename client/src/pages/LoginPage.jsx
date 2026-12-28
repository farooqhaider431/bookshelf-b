import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { saveLogin, request } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("Please wait...");
    try {
      const data = await request("POST", "/auth/login", { email, password });
      saveLogin(data);
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <Layout title="Sign In" message={message}>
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
        <p>
          Password
          <br />
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </p>
        <input type="submit" value="Sign In" />
      </form>
      <p>
        <Link to="/forgot">Forgot your password?</Link> |{" "}
        <Link to="/signup">Create an account</Link>
      </p>
    </Layout>
  );
}
