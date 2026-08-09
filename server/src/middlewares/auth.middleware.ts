import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import AppError from "../utils/AppError.js";

interface JwtPayload {
  userId: string;
  role: "admin" | "employee";
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

const authenticate = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    console.log("AUTH HEADER:", authHeader);

    if (!authHeader) {
      return next(
        new AppError("Authorization header missing", 401)
      );
    }

    if (!authHeader.startsWith("Bearer ")) {
      return next(
        new AppError("Invalid authorization format", 401)
      );
    }

    const token = authHeader.substring(7).trim();

    console.log("TOKEN:", token);

    if (!token) {
      return next(
        new AppError("Token missing", 401)
      );
    }

    const secret = process.env.JWT_SECRET;

    console.log("JWT SECRET EXISTS:", Boolean(secret));

    if (!secret) {
      return next(
        new AppError("JWT secret is not configured", 500)
      );
    }

    const decoded = jwt.verify(token, secret) as JwtPayload;

    console.log("DECODED JWT:", decoded);

    req.user = decoded;

    next();
  } catch (error) {
    console.error("JWT ERROR:", error);

    return next(
      new AppError("Invalid or expired token", 401)
    );
  }
};

export default authenticate;