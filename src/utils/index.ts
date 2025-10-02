import type { Product } from "./interfaces";

const product: Product = {
  name: "Gadget",
  price: 99.99,
  brand: "TechBrand",
  color: "Black",
};
function addProduct(p: Product) {
  console.log("Product added:", p);
}
addProduct(product);
