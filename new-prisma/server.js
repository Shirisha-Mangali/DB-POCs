import express from "express";
import "dotenv/config";
import prisma from "./prismaClient.js";


const app = express();
app.use(express.json());

app.get("/", (req, res) => res.send("home page"));

// Create Category
app.post("/categories", async (req, res) => {
  const { name } = req.body;
  const cat = await prisma.category.create({ data: { name } });
  res.json(cat);
});

// Get all categories
app.get("/categories", async (req, res) => {
  const cats = await prisma.category.findMany({
    include: { products: true },
  });
  res.json(cats);
});

// Create Supplier
app.post("/suppliers", async (req, res) => {
  const { name, contact } = req.body;
  const supplier = await prisma.supplier.create({ data: { name, contact } });
  res.json(supplier);
});

// Create Product
app.post("/products", async (req, res) => {
  const { name, sku, priceCents, categoryId, supplierId } = req.body;
  const p = await prisma.product.create({
    data: { name, sku, priceCents, categoryId, supplierId },
  });
  res.json(p);
});
app.get("/supply", async (req, res) => {
  try {
    const suppliers = await prisma.Supply.findMany({
      include: { products: true }, // optional if you want related products
    });
    res.json(suppliers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch suppliers" });
  }
})


// Get products
app.get("/products", async (req, res) => {
  const products = await prisma.product.findMany({
    include: { category: true, supplier: true },
  });
  res.json(products);
});


// Graceful shutdown
// process.on("SIGINT", async () => {
//   await prisma.$disconnect();
//   process.exit(0);
// });

const port = process.env.PORT || 3000;
app.listen(port, () =>
  console.log(`Server running → http://localhost:${port}`)
);
