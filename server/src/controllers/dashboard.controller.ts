import { NextFunction, Request, Response } from "express";

import {
  getDashboardStats,
} from "../services/dashboard.service.js";

export const getStats = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const stats = await getDashboardStats();

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};