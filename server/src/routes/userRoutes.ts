import { Router } from "express";
import {
  createUser,
  getUserByCognitoId,
  getUsers,
} from "../controllers/userController.js";

const router = Router();

router.get("/", getUsers);
router.get("/cognitoId/:cognitoId", getUserByCognitoId);
router.post("/", createUser);

export default router;
