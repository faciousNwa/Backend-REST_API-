import express from "express";

const router = express.Router();

router.get("/yolo", (req, res) => {
  res.json({ message: "Welcome to the Movie API!" });
});
router.delete("/yolo", (req, res) => {
  res.json({ message: "Wdelete!" });
});
router.put("/yolo", (req, res) => {
  res.json({ message: "put" });
});
router.post("/yolo", (req, res) => {
  res.json({ message: "post" });
});

export default router;
