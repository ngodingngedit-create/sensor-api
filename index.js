const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// endpoint test
app.get("/", (req, res) => {
  res.json({ status: "API hidup 🚀" });
});

// endpoint untuk sensor
app.post("/sensor", (req, res) => {
  const data = req.body;
  console.log("Data sensor masuk:", data);

  res.json({
    success: true,
    message: "Data diterima",
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server jalan di port", PORT);
});
