import { Router } from "express";

import authenticate from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/role.middleware.js";
import validate from "../middlewares/validate.middleware.js";

import {
  createNewEmployee,
  removeEmployee,
  getAllEmployees,
  getEmployee,
  updateExistingEmployee,
} from "../controllers/user.controller.js";

import {
  createEmployeeSchema,
  employeeIdSchema,
  updateEmployeeSchema,
} from "../validators/user.validatior.js";

const router = Router();

router.use(authenticate, authorize("admin"));

router.get("/", getAllEmployees);

router.post(
  "/",
  validate(createEmployeeSchema),
  createNewEmployee
);

router.get(
  "/:id",
  validate(employeeIdSchema),
  getEmployee
);

router.put(
  "/:id",
  validate(updateEmployeeSchema),
  updateExistingEmployee
);

router.delete(
  "/:id",
  validate(employeeIdSchema),
  removeEmployee
);

export default router;
