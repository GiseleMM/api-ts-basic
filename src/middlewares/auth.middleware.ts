import type { Request, NextFunction, Response } from "express";
import { UnauthorizationError } from "../errors/unauthorization.error.js";
import { verifyToken } from "../utils/jwt-custom.js";

export interface AuthRequest extends Request {
  userId?: string;
}
export function requireAuth(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const header = req.headers["authorization"];
    if (!header || !header.startsWith("Bearer")) {
      throw new UnauthorizationError("need to token");
    }
    const token = header.slice("Bearer".length);
    // const secret=process.env["ACCESS_TOKEN"] as string;

    // if(!secret) throw new Error("Internal server error");

    const decoded = verifyToken(token) as { userId: string };
    if (!decoded || typeof decoded === "string")
      throw new UnauthorizationError();

    req.userId = decoded.userId as string;
    next();
  } catch (error) {
    next(error);
  }
}
