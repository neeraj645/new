import express from "express";
import {
  createFabric,
  updateFabric,
  deleteFabric,
  getAdminFabrics,
  getPublicFabrics,
  getFabricById,
} from "../controllers/fabric.controller.js";
import {
  createFabricSchema,
  updateFabricSchema,
} from "../validator/fabric.validator.js";
import validate from "../middlewares/zod.js";
import auth from "../middlewares/authenticate.js";

const router = express.Router();

// Public routes (Users can only see fabrics with status = true)
router.get("/", getPublicFabrics);

// Admin routes (Only admin can view all fabrics, add, update, delete)
router.get("/admin", auth("ADMIN"), getAdminFabrics);
router.post("/", auth("ADMIN"), validate(createFabricSchema), createFabric);
router.put("/:id", auth("ADMIN"), validate(updateFabricSchema), updateFabric);
router.delete("/:id", auth("ADMIN"), deleteFabric);

// Get single fabric by ID
router.get("/:id", getFabricById);

export default router;
