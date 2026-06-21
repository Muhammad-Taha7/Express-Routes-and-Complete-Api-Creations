import express from "express";
import productRoutes from "./Routes/ProductsProute.js";
import {blogsroute} from "./Routes/BlogsRoute.js";
import contactRoute from "./Routes/contactRoute.js";
import path from "path";

const app = express();

app.use(express.json());

// Routes
app.use("/api/products", productRoutes);
app.use("/api/blogs", blogsroute);
app.use("/api/contact", contactRoute);

// Home route
app.get("/", (req, res) => {
  res.send("Home Page");
});

// 404 page
app.use((req, res) => {
  res.status(404).sendFile("404.html", { root: "./public" });
});

export default app;