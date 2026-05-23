import express from "express";
import rateLimit from "express-rate-limit";
import { createContact } from "../controllers/contactController.js";
import { validateContact } from "../middleware/contactValidation.js";
import { verifyTurnstile } from "../middleware/verifyTurnstile.js";

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: {
    message: "Too many messages. Please try again later.",
  },
});

router.post("/", contactLimiter, validateContact, verifyTurnstile, createContact);

export default router;