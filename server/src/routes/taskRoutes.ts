import { Router } from "express";
import {
  createTask,
  getTasksByProjectId,
  getTasksByUserId,
  updateTaskStatusById,
} from "../controllers/taskController.js";

const router = Router();

router.get("/project/:projectId", getTasksByProjectId);
router.get("/user/:userId", getTasksByUserId);
router.post("/", createTask);
router.patch("/:id/status", updateTaskStatusById);

export default router;
