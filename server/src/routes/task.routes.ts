import { Router } from "express";

import authenticate from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/role.middleware.js";
import validate from "../middlewares/validate.middleware.js";

import {
  createNewTask,
  getTasks,
  getTask,
  updateExistingTask,
  removeTask,
} from "../controllers/task.controller.js";

import {
  createTaskSchema,
  taskIdSchema,
  updateTaskSchema,
} from "../validators/task.validator.js";

const router = Router();

router.use(authenticate, authorize("admin"));

router.get("/", getTasks);

router.post(
  "/",
  validate(createTaskSchema),
  createNewTask
);

router.get(
  "/:id",
  validate(taskIdSchema),
  getTask
);

router.put(
  "/:id",
  validate(updateTaskSchema),
  updateExistingTask
);

router.delete(
  "/:id",
  validate(taskIdSchema),
  removeTask
);

export default router;
