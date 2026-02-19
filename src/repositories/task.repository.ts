import { Task, TaskStatus } from "../types/tasks";

class TaskRepository {
  private tasks = new Map<string, Task>();

  create(task: Task) {
    this.tasks.set(task.id, task);
    return task;
  }

  updateStatus(id: string, status: TaskStatus, result?: string) {
    const task = this.tasks.get(id);

    if (!task) return null;

    task.status = status;
    task.updatedAt = new Date();

    if (result) {
      task.result = result;
    }

    this.tasks.set(id, task);
    return task;
  }

  findById(id: string) {
    return this.tasks.get(id) || null;
  }
}

export const taskRepository = new TaskRepository();
