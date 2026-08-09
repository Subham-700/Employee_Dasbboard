import { Router } from "express";

import authenticate from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/role.middleware.js";

import { getStats } from "../controllers/dashboard.controller.js";

const router = Router();

router.use(authenticate, authorize("admin"));

router.get("/stats", getStats);

export default router;