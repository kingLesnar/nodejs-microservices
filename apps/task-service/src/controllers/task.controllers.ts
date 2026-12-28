import { Request, Response, NextFunction } from "express";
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
    console.log("listTasks got hit ->>>>.");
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
    const task = await taskService.getSingleTask(req.body, userId);

    successResponse(res, { task }, 201);
  } catch (error) {
    next(error);
  }
}
export async function deleteSingleTasks(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { userId } = requireIdentity(req);
    const task = await taskService.deleteSingleTasks(req.body, userId);

    successResponse(res, { task }, 201);
  } catch (error) {
    next(error);
  }
}
