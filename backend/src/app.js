import express from "express";
import cors from "cors"; // ✅ import cors
import productRoutes from "./routes/product.routes.js";

const app = express();

// Enable CORS
app.use(cors({
  origin: "http://localhost:8080", // your frontend URL
  methods: ["GET", "POST", "PUT", "DELETE"],
}));

app.use(express.json());

// Homepage route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to Homepage" });
});

// Product routes
app.use("/products", productRoutes);

export default app;
