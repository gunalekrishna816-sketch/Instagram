const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});
app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "Server is working"
  });
});

// Demo login endpoint — dummy data only
app.post("/api/login", (req, res) => {
  const { username } = req.body;

  res.json({
    success: true,
    message: `Demo request received for ${username}`
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Demo server running on port ${PORT}`);
});
