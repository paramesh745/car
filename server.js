const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();
const path = require('path');

const registerRoutes = require('./routes/register'); // register route file

const app = express();

// 🔹 Middleware
app.use(cors({ origin: "*" })); // allow all origins (restrict in production)
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 🔹 Serve frontend files (put Register.html, index.html inside /public)
app.use(express.static(path.join(__dirname, "public")));

// 🔹 Session setup
app.use(session({
  secret: 'mySecretKey123',   // ⚠️ change this to a strong secret in production
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }   // set true only with HTTPS
}));

// 🔹 Routes
app.use('/', registerRoutes);

// 🔹 Session check API
app.get("/session", (req, res) => {
  if (req.session.user) {
    res.json({ loggedIn: true, name: req.session.user.name });
  } else {
    res.json({ loggedIn: false });
  }
});

// 🔹 Logout route
app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error("❌ Logout error:", err);
      return res.json({ success: false, message: "Logout failed" });
    }
    res.clearCookie("connect.sid"); // clear session cookie
    res.json({ success: true, message: "Logged out successfully" });
  });
});

// 🔹 Start server
app.listen(3000, () => console.log("✅ Server running on http://localhost:3000"));
