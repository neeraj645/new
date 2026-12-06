import express from "express";
import {
  createCollection,
  updateCollection,
  deleteCollection,
  getAdminCollections,
  getPublicCollections,
  getCollectionById,
} from "../controllers/collection.controller.js";
import {
  createCollectionSchema,
  updateCollectionSchema,
} from "../validator/collection.validator.js";
import validate from "../middlewares/zod.js";
import auth from "../middlewares/authenticate.js";

const router = express.Router();

router.get("/", getPublicCollections);

router.get("/admin", auth("ADMIN"), getAdminCollections);
router.post(
  "/",
  auth("ADMIN"),
  validate(createCollectionSchema),
  createCollection
);
router.put(
  "/:id",
  auth("ADMIN"),
  validate(updateCollectionSchema),
  updateCollection
);
router.delete("/:id", auth("ADMIN"), deleteCollection);

router.get("/:id", getCollectionById);

export default router;
