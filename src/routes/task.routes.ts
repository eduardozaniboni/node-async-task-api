import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import {
  createTaskController,
  getTaskController,
} from "../controllers/task.controller";

const router = Router();

router.post("/", authMiddleware, createTaskController);
router.get("/:id", authMiddleware, getTaskController);

export default router;
