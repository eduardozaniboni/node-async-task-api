import { Worker } from "bullmq";
import { redisConnection } from "./redis";
import { analyzeText } from "../services/ai.service";
import { updateTaskStore } from "../stores/task.store";

const worker = new Worker(
  "task-processing",
  async (job) => {
    const { taskId, text } = job.data;

    console.log("📥 Processing job:", taskId);

    await updateTaskStore(taskId, {
      status: "processing",
    });

    const result = await analyzeText(text);

    await updateTaskStore(taskId, {
      status: "completed",
      result,
    });

    return { result };
  },
  {
    connection: redisConnection,
  },
);

worker.on("failed", async (job, err) => {
  if (job) {
    await updateTaskStore(job.data.taskId, {
      status: "failed",
    });
  }

  console.error("❌ Job failed:", err);
});
