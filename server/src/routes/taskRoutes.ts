import { Router } from "express";
import {
  getTasksByProjectId,
  getTasksByUserId,
} from "../controllers/taskController.js";

const router = Router();

router.get("/project/:projectId", getTasksByProjectId);
router.get("/user/:userId", getTasksByUserId);

export default router;
