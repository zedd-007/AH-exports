import express from "express";
import {
  getProducts,
  getProductsByCategory,
  createProduct,
} from "../controllers/productController.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/:category", getProductsByCategory);
router.post("/", createProduct);

export default router;