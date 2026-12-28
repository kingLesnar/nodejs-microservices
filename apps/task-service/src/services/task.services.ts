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

export async function getSingleTask(id: string, userId: string, role: string) {
  if (!userId || !role) {
    throw new AppError(401, "Missing user identity");
  }
  const task = await taskRepo.findSingleTaskById(id);

  if (!task) {
    throw new AppError(404, "Task not found");
  }

  if (role !== "ADMIN" && task.created_by !== userId) {
    throw new AppError(403, "Forbidden");
  }

  return convertToPublicTask(task);
}
export async function deleteSingleTask(id: string, role: string) {
  if (role !== "ADMIN") {
    throw new AppError(403, "Forbidden");
  }

  const task = await taskRepo.findSingleTaskById(id);
  if (!task) {
    throw new AppError(404, "Task not found");
  }

  await taskRepo.deleteTaskById(id);
  return { id };
}

export async function updateSingleTask(
  id: string,
  userId: string,
  role: string,
  status: string,
) {
  if (!userId || !role) {
    throw new AppError(401, "Missing user identity");
  }

  const task = await taskRepo.findSingleTaskById(id);

  if (role !== "ADMIN" && task.created_by !== userId) {
    throw new AppError(403, "Forbidden");
  }

  const updatedTask = await taskRepo.findSingleTaskByIdAndUpdate(id, status);

  return convertToPublicTask(updatedTask);
}
