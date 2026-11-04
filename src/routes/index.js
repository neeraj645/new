import signupRoute from "./auth.route.js";
import contactRoute from "./contact.route.js";
import faqRoute from "./faq.route.js";
import fabricRoute from "./fabric.route.js";
import express from "express";

const router = express.Router();

router.use("/auth", signupRoute);
router.use("/contact", contactRoute);
router.use("/faq", faqRoute);
router.use("/fabric", fabricRoute);

export default router;