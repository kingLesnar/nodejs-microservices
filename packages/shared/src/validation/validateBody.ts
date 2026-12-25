import type { ZodSchema } from "zod/v3";
import type { NextFunction, Request, Response } from "express";
import { AppError } from "../errors/AppError";

export function validateBody(schema: ZodSchema) {
  console.log("came inside validate");
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const message = result.error.issues
        .map((issue) => issue.message)
        .join(", ");

      return next(new AppError(400, message));
    }
    console.log("going outasideee inside validate");

    req.body = result.data;
    next();
  };
}
