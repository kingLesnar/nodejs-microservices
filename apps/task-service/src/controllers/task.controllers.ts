import type { Request, Response, NextFunction } from "express";
import { AppError, successResponse } from "shared";
import * as taskService from "../services/task.services";

function requireIdentity(req: Request) {
  const userId = req.header("x-user-id");
  const role = req.header("x-user-role");

  if (!userId || !role) {
    throw new AppError(401, "Missing user identity");
  }
  return { userId, role };
}

export async function createTask(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const { userId } = requireIdentity(req);
  try {
    const task = await taskService.createTask(req.body, userId);

    successResponse(res, { task }, 201);
  } catch (error) {
    next(error);
  }
}

export async function listTasks(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { userId, role } = requireIdentity(req);
    const tasks = await taskService.listTasks(userId, role);

    successResponse(res, { tasks }, 200);
  } catch (error) {
    next(error);
  }
}
export async function getSingleTask(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { userId, role } = requireIdentity(req);
    const id = String(req.params.id);
    const task = await taskService.getSingleTask(id, userId, role);

    successResponse(res, { task });
  } catch (error) {
    next(error);
  }
}
export async function deleteSingleTask(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { role } = requireIdentity(req);
    const id = String(req.params.id);
    const deletedResult = await taskService.deleteSingleTask(id, role);

    successResponse(res, deletedResult);
  } catch (error) {
    next(error);
  }
}

export async function updateSingleTask(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { userId, role } = requireIdentity(req);
    const { status } = req.body;
    const id = String(req.params.id);

    const task = await taskService.updateSingleTask(id, userId, role, status);

    successResponse(res, { task }, 200);
  } catch (error) {
    next(error);
  }
}
