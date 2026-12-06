import signupRoute from "./auth.route.js";
import contactRoute from "./contact.route.js";
import faqRoute from "./faq.route.js";
import fabricRoute from "./fabric.route.js";
import collectionRoute from "./collection.route.js";
import productRoute from "./product.route.js";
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
router.use("/collection", collectionRoute);
router.use("/product", productRoute);
router.use("/user", userRoute);

export default router;