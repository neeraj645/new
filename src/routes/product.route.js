import express from "express";
import {
  createProduct,
  updateProduct,
  deleteProduct,
  getAdminProducts,
  getPublicProducts,
  getProductById,
} from "../controllers/product.controller.js";
import {
  createProductSchema,
  updateProductSchema,
} from "../validator/product.validator.js";
import validate from "../middlewares/zod.js";
import auth from "../middlewares/authenticate.js";

const router = express.Router();

router.get("/", getPublicProducts);

router.get("/admin", auth("ADMIN"), getAdminProducts);
router.post("/", auth("ADMIN"), validate(createProductSchema), createProduct);
router.put("/:id", auth("ADMIN"), validate(updateProductSchema), updateProduct);
router.delete("/:id", auth("ADMIN"), deleteProduct);

router.get("/:id", getProductById);

export default router;
