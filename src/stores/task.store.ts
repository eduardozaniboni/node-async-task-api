import { redisConnection } from "../queue/redis";

export interface TaskData {
  id: string;
  userId: string;
  status: "queued" | "processing" | "completed" | "failed";
  result?: string;
  createdAt: string;
  updatedAt: string;
}

const taskKey = (id: string) => `task:${id}`;

export async function createTaskStore(task: TaskData) {
  const key = taskKey(task.id);

  await redisConnection.hset(key, {
    id: task.id,
    userId: task.userId,
    status: task.status,
    result: task.result ?? "",
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
  });

  // opcional: expira em 1 hora
  await redisConnection.expire(key, 60 * 60);
}

export async function updateTaskStore(
  id: string,
  data: Partial<Omit<TaskData, "id" | "userId" | "createdAt">>,
) {
  const key = taskKey(id);

  const updatedAt = new Date().toISOString();

  await redisConnection.hset(key, {
    ...data,
    updatedAt,
  });
}

export async function getTaskStore(id: string): Promise<TaskData | null> {
  const key = taskKey(id);

  const data = await redisConnection.hgetall(key);

  if (!data || Object.keys(data).length === 0) {
    return null;
  }

  return {
    id: data.id,
    userId: data.userId,
    status: data.status as TaskData["status"],
    result: data.result || undefined,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
}
