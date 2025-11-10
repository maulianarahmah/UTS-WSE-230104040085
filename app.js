const express = require("express");
const app = express();
const booksRoutes = require("./routes/booksRoutes");

app.use(express.json());
app.use("/api/books", booksRoutes);

app.get("/api/info", (req, res) => {
  res.status(200).json({
    name: "UTS Web Service Engineering",
    author: "Siti Mauliana Rahmah",
    nim: "230104040085",
    resource: "books",
    date: "10 November 2025"
  });
});

app.listen(3000, () => console.log("Server running on port 3000"));
