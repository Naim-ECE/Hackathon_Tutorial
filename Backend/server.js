import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
const PORT = 3000;

const users = [
  { id: 1, name: "Alice", roll: 1 },
  { id: 2, name: "Bob", roll: 2 },
  { id: 3, name: "Charlie", roll: 3 },
];

const products = [
  { name: "Product1", price: 200 },
  { name: "Product2", price: 500 },
];

app.get("/users", (req, res) => {
  res.json(users);
});

app.get("/products", (req, res) => {
  for (let index = 0; index < products.length; index++) {
    const element = products[index];
    console.log(element);
  }
  const filteredProducts = products.filter((product) => {
    return product.price > 300;
  });
  res.json(filteredProducts);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
