import express from "express";
import { verifyAdmin } from "../middleware/authMiddleware.js";
import {
  createPortfolio,
  getPortfolio,
  deletePortfolio
} from "../controllers/portfolioController.js";

const router = express.Router();

router.get("/", getPortfolio); // public

router.post("/", verifyAdmin, createPortfolio); // protected

router.delete("/:id", verifyAdmin, deletePortfolio); // protected

export default router;