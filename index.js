const express = require("express");
const users = require("./MOCK_DATA.json");
const app = express();

app.get("/", (req, res) => {
  res.json("Hello from express");
});

app.get("/users", (req, res) => {
  if (users && users.length > 0) {
    res.json(users);
  } else {
    res.status(404).json({ message: "Users not found" });
  }
});

app.listen(5000, () => {
  console.log("Server running");
});
