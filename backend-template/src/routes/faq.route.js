import express from "express";
import {
  createFaq,
  updateFaq,
  deleteFaq,
  getAdminFaqs,
  getPublicFaqs,
  getFaqById,
} from "../controllers/faq.controller.js";
import {
  createFaqSchema,
  updateFaqSchema,
} from "../validator/faq.validator.js";
import validate from "../middlewares/zod.js";
import auth from "../middlewares/authenticate.js";

const router = express.Router();

// Public routes (Users can only see FAQs with status = true)
router.get("/", getPublicFaqs);

// Admin routes (Only admin can view all FAQs, add, update, delete)
router.get("/admin", auth("ADMIN"), getAdminFaqs);
router.post("/", auth("ADMIN"), validate(createFaqSchema), createFaq);
router.put("/:id", auth("ADMIN"), validate(updateFaqSchema), updateFaq);
router.delete("/:id", auth("ADMIN"), deleteFaq);

// Get single FAQ by ID
router.get("/:id", getFaqById);

export default router;
