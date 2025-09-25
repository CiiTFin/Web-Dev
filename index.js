import express from "express";
import dotnev from "dotenv";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to BlataDitz.",
  });
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});