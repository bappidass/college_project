// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // parse JSON bodies


// Health check route
app.get("/", (req, res) => {
  res.json({ message: "🚀 Server is running!" });
});

// Example API route
app.get("/api/get-products", (req, res) => {
  const products =  [
    {
      id: 1,
      name: "iPhone 15 Pro",
      brand: "Apple",
      price: 1299,
      inStock: true,
      specs: {
        color: "Black Titanium",
        storage: "256GB",
        display: "6.1-inch OLED",
      },
    },
    {
      id: 2,
      name: "Galaxy S24 Ultra",
      brand: "Samsung",
      price: 1199,
      inStock: true,
      specs: {
        color: "Phantom Black",
        storage: "512GB",
        display: "6.8-inch AMOLED",
      },
    },
    {
      id: 3,
      name: "Pixel 8 Pro",
      brand: "Google",
      price: 999,
      inStock: false,
      specs: {
        color: "Obsidian",
        storage: "128GB",
        display: "6.7-inch OLED",
      },
    },
  ];;

  res.json(products , 'created by bappi das');
});



// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server listening on port ${PORT}`);
});
