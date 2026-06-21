import express from "express";
import data from "../data.json" with { type: "json" };

const router = express.Router();

// GET all products
router.get("", (req, res) => {
  res.json(data);
});

export default router;