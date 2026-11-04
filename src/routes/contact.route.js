import express from "express";
import { submitContact, getAllContacts } from "../controllers/contact.controller.js";
import { createContactSchema } from "../validator/contact.validator.js";
import validate from "../middlewares/zod.js";

const router = express.Router();

router.post("/", validate(createContactSchema), submitContact);
router.get("/", getAllContacts);

export default router;
