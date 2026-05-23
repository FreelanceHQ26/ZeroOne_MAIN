import express from "express";
import { adminLogin } from "../controllers/adminloginController.js";

const router = express.Router();

router.post("/login", adminLogin);

export default router;