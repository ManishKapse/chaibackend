const express = require("express");
const app = express();
const port = 3000;
require("dotenv").config();

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/login", (req, res) => {
  res.send("Login Page");
});

app.get("/youtube", (req, res) => {
  res.send("YouTube Page");
});

app.listen(process.env.PORT, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
