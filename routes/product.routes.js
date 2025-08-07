import express from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  deleteProduct,
  updateProduct,
} from "../controllers/product_controller.js";

const ProductRouter = express.Router();

ProductRouter.post("/products", createProduct);
ProductRouter.get("/products", getAllProducts);
ProductRouter.get("/products/:id", getProductById);
ProductRouter.put("/products/:id", updateProduct);
ProductRouter.delete("/products/:id", deleteProduct);

export default ProductRouter;
