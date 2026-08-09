import { Router } from "express";

import authenticate from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/role.middleware.js";
import validate from "../middlewares/validate.middleware.js";

import {
  getEmployeeTasks,
  updateEmployeeTaskStatus,
} from "../controllers/task.controller.js";

import {
  taskIdSchema,
  updateTaskStatusSchema,
} from "../validators/task.validator.js";

const router = Router();

router.use(authenticate, authorize("employee"));

router.get("/my-tasks", getEmployeeTasks);

router.patch(
  "/:id/status",
  validate(updateTaskStatusSchema),
  updateEmployeeTaskStatus
);

export default router;