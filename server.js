const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

require("dotenv").config();
const express = require("express");
const path = require("path");
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use((req, res, next) => {
  req.body = req.body || {};
  next();
});
const clientDist = path.join(__dirname, "client", "dist");
app.use(express.static(clientDist));

app.use("/api/auth", require("./routes/auth"));
app.use("/api/search", require("./routes/search"));
app.use("/api/books", require("./routes/books"));
app.use("/api/me", require("./routes/me"));
app.use("/api/shelves", require("./routes/shelves"));
app.use("/api/admin", require("./routes/admin"));

// Serve the React SPA for any non-API GET route
app.use((req, res, next) => {
  if (req.method === "GET" && !req.path.startsWith("/api/")) {
    return res.sendFile(path.join(clientDist, "index.html"));
  }
  next();
});

// Every error from the routes ends up here
app.use((err, req, res, next) => {
  if (err.code === 11000) return res.status(409).json({ error: "That already exists" });
  if (err.name === "ValidationError" || err.name === "CastError") {
    return res.status(400).json({ error: "Invalid data" });
  }
  if (err.status && err.status < 500) return res.status(err.status).json({ error: "Bad request" });
  console.log(err);
  res.status(500).json({ error: "Something went wrong" });
});

if (!process.env.JWT_SECRET) {
  console.log("Add JWT_SECRET to your .env file");
  process.exit(1);
}

// Start the server only after the database connects
connectDB()
  .then(() => {
    app.listen(PORT, () => console.log("Server running on http://localhost:" + PORT));
  })
  .catch((err) => {
    console.log("Database connection failed: " + err.message);
    process.exit(1);
  });
