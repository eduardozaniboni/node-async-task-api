import { Request, Response } from "express";
import { createTask, getTaskById } from "../services/task.service";

export async function createTaskController(req: Request, res: Response) {
  const { text } = req.body;
  const userId = req.user!.id;

  const task = await createTask({ text, userId });

  return res.status(201).json({ task });
}

export async function getTaskController(req: Request, res: Response) {
  const { id } = req.params as { id: string };

  const task = await getTaskById(id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  return res.json(task);
}
