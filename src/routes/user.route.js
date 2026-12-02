import express from "express";
import {
  getUserProfile,
  updateUserProfile,
} from "../controllers/user.controller.js";
import auth from "../middlewares/authenticate.js";
import validate from "../middlewares/zod.js";
import { updateUserProfileSchema } from "../validator/user.validator.js";

const router = express.Router();

router.get("/profile", auth(), getUserProfile);
router.patch(
  "/profile",
  auth(),
  validate(updateUserProfileSchema),
  updateUserProfile
);

export default router;
