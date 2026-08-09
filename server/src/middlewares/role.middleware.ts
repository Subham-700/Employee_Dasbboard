import { NextFunction, Request, Response } from "express";
import { UserRole } from "../models/User.js";
import AppError from "../utils/AppError.js";

const authorize =
  (...allowedRoles: UserRole[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError("Authentication required", 401));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(new AppError("Access denied", 403));
    }

    next();
  };

export default authorize;