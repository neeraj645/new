import express from "express";
const router = express.Router();

import {signupUser, verifyEmailUser, resendOtpUser, forgotPasswordUser, resendResetOtpUser, verifyResetOtpUser, resetPasswordUser, loginUser, logoutUser} from "../controllers/auth.controller.js";
import {signupSchema, verifyEmailSchema, resendOtpSchema, forgotPasswordSchema, resendResetOtpSchema, verifyResetOtpSchema, resetPasswordSchema, loginSchema} from "../validator/auth.validator.js";
import validate from "../middlewares/zod.js";
import auth from "../middlewares/authenticate.js";

router.post("/signup", validate(signupSchema), signupUser);
router.post("/verify-email", validate(verifyEmailSchema), verifyEmailUser);
router.post("/resend-otp", validate(resendOtpSchema), resendOtpUser);
router.post("/forgot-password", validate(forgotPasswordSchema), forgotPasswordUser);
router.post("/resend-reset-otp", validate(resendResetOtpSchema), resendResetOtpUser);
router.post("/verify-reset-otp", validate(verifyResetOtpSchema), verifyResetOtpUser);
router.post("/reset-password", validate(resetPasswordSchema), resetPasswordUser);
router.post("/login", validate(loginSchema), loginUser);
router.post("/logout", auth(), logoutUser);

export default router;