import signupRoute from "./auth.route.js";
import contactRoute from "./contact.route.js";
import faqRoute from "./faq.route.js";
import fabricRoute from "./fabric.route.js";
import userRoute from "./user.route.js";
import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Welcome to Palame API",
  });
});
router.use("/auth", signupRoute);
router.use("/contact", contactRoute);
router.use("/faq", faqRoute);
router.use("/fabric", fabricRoute);
router.use("/user", userRoute);

export default router;