const express = require('express');
const app = express();
require('dotenv').config

const PORT = 3000;

// Sample Data (Fake Database)
const users = [
  { id: 1, name: "John", email: "john@gmail.com" },
  { id: 2, name: "Alice", email: "alice@gmail.com" },
  { id: 3, name: "Bob", email: "bob@gmail.com" }
];


// 🔹 1️⃣ GET - Home Route
app.get('/', (req, res) => {
  res.send("Welcome to Users API");
});


// 🔹 2️⃣ GET - Fetch All Users
app.get('/users', (req, res) => {
  res.status(200).json(users);
});


// 🔹 3️⃣ GET - Fetch Single User by ID (Route Parameter)
app.get('/users/:id/:name', (req, res) => {

  const userId = parseInt(req.params.id);

  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
// res.json("welcome to the Nodejs")
    res.json(req.params)
//   res.json(`welcome ${user.name}`);
});


// 🔹 4️⃣ GET - Using Query Parameters
// Example: /search?name=John
app.get('/search', (req, res) => {
  const name = req.query.name;

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(name?.toLowerCase())
  );

  res.json(filteredUsers);
});


// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});