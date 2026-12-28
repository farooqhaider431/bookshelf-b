import { useState } from "react";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";

export default function SignupPage() {
  const { saveLogin, request } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("Please wait...");
    try {
      const data = await request("POST", "/auth/signup", {
        name,
        email,
        password,
      });
      saveLogin(data);
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <Layout title="Create Account" message={message}>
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
          Password (6 or more characters)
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
        <input type="submit" value="Create Account" />
      </form>
    </Layout>
  );
}
