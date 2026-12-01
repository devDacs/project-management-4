import { Router } from "express";
import {
  createTask,
  getTasksByProjectId,
  getTasksByUserId,
} from "../controllers/taskController.js";

const router = Router();

router.get("/project/:projectId", getTasksByProjectId);
router.get("/user/:userId", getTasksByUserId);
router.post("/", createTask);

export default router;
