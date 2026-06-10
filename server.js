const express = require("express");
const { createClient } = require("redis");

const app = express();
const PORT = 5000;

app.use(express.json());

// Redis Client
const redisClient = createClient({
  url: "redis://localhost:6379",
});

redisClient.on("error", (err) => {
  console.log("Redis Error:", err);
});

redisClient.on("connect", () => {
  console.log("Redis Connected");
});

(async () => {
  await redisClient.connect();
})();

// Sample Data
const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Phone", price: 20000 },
  { id: 3, name: "Headphones", price: 2000 },
];

// Home Route
app.get("/", (req, res) => {
  res.send("Task 4 Redis Caching API is running");
});

// GET Products with Cache
app.get("/products", async (req, res) => {
  try {
    const cachedProducts = await redisClient.get("products");

    console.log("Cached Products:", cachedProducts);

    if (cachedProducts) {
      console.log("Serving from Redis Cache");

      return res.json({
        source: "Redis Cache",
        data: JSON.parse(cachedProducts),
      });
    }

    console.log("Serving from Server Data");

    // Simulate slow database
    await new Promise((resolve) => setTimeout(resolve, 1000));

    await redisClient.setEx(
      "products",
      60,
      JSON.stringify(products)
    );

    res.json({
      source: "Server Data",
      data: products,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
});

// Add Product and Clear Cache
app.post("/products", async (req, res) => {
  try {
    const newProduct = {
      id: products.length + 1,
      name: req.body.name,
      price: req.body.price,
    };

    products.push(newProduct);

    await redisClient.del("products");

    res.status(201).json({
      message: "Product added and cache cleared",
      product: newProduct,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
});

// Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});