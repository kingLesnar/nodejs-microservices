import { validateBody } from "shared";
import { Router } from "express";
import { createTaskSchema, updateTaskSchema } from "../schemas/task.schemas";
import * as taskController from "../controllers/task.controllers";

const router = Router();

router.post(
  "/create",
  validateBody(createTaskSchema),
  taskController.createTask,
);

router.get("/getAll", taskController.listTasks);
router.get("/:id", taskController.getSingleTask);
router.delete("/:id", taskController.deleteSingleTask);
router.put(
  "/update/:id",
  validateBody(updateTaskSchema),
  taskController.updateSingleTask,
);

export default router;
