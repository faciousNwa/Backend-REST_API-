import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

//endpoints
app.get("/", (req, res) => {
  res.send({ movie: "Hello, John World!" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
