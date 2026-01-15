const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// data sementara (nanti dari DB)
let products = [];

app.get("/products", (req, res) => {
  res.json(products);
});

app.post("/products", (req, res) => {
  products.push(req.body);
  res.json({ message: "Produk ditambahkan" });
});

app.listen(process.env.PORT || 3000);
