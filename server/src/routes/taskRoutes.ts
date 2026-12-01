import { Router } from "express";
import {
  getTasksByProjectId,
  getTasksByUserId,
} from "../controllers/taskController.js";

const router = Router();

router.get("/project/:id", getTasksByProjectId);
router.get("/user/:id", getTasksByUserId);

export default router;
