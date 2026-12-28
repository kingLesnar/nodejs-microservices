import { validateBody } from "shared";
import { Router } from "express";
import { createTaskSchema } from "../schemas/task.schemas";
import * as taskController from "../controllers/task.controllers";

const router = Router();

router.post(
  "/create",
  validateBody(createTaskSchema),
  taskController.createTask,
);

router.get("/getAll", validateBody(createTaskSchema), taskController.listTasks);
export default router;
