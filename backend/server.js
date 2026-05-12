const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());

app.get("/api/message", (req, res) => {
  res.json({
    message: "Frontend connected to backend successfully!"
  });
});

app.listen(5000, "0.0.0.0", () => {
  console.log("Backend running on port 5000");
});
