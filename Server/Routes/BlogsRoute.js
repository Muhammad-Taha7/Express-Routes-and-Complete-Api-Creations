import express from "express";
import data from '../Blogs.json' with {type: "json"};
export const blogsroute = express.Router();
blogsroute.get("/", (req, res) => {
  res.json(data);
});