import { createTaskInput } from "../schemas/task.schemas";
import { AppError, signToken } from "shared";
import * as taskRepo from "../repositories/task.repo";
import { convertToPublicTask } from "../utils/task.utils";

export async function createTask(input: createTaskInput, userId: string) {
  const newTask = await taskRepo.createTask({
    title: input.title,
    createdBy: userId,
  });

  return convertToPublicTask(newTask);
}

export async function listTasks(userId: string, role: string) {
  if (!userId || !role) {
    throw new AppError(401, "Missing user identity");
  }
  const tasks = await taskRepo.listTasks({ userId, role });
  return tasks.map(convertToPublicTask);
}
