export type TaskStatus = "queued" | "processing" | "completed" | "failed";

export interface Task {
  id: string;
  userId: string;
  status: TaskStatus;
  result?: string;
  createdAt: Date;
  updatedAt: Date;
}
