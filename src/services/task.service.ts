import { v4 as uuidv4 } from "uuid";
import { taskQueue } from "../queue/task.queue";
import { createTaskStore, getTaskStore } from "../stores/task.store";

export async function createTask(data: { text: string; userId: string }) {
  const taskId = uuidv4();

  await createTaskStore({
    id: taskId,
    userId: data.userId,
    status: "queued",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

  await taskQueue.add("process-task", {
    taskId,
    text: data.text,
    userId: data.userId,
  });

  return {
    id: taskId,
    status: "queued",
  };
}

export async function getTaskById(id: string) {
  return getTaskStore(id);
}
