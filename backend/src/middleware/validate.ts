import type { NextFunction, Request, Response } from "express";
import { ZodError, type ZodTypeAny } from "zod";
import { ApiError } from "../utils/api-error.js";

export function validate(schema: ZodTypeAny) {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      const parsed = schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      }) as { body?: unknown; query?: unknown; params?: unknown };
      req.body = parsed.body ?? req.body;
      return next();
    } catch (error) {
      if (error instanceof ZodError) {
        return next(
          ApiError.unprocessable(
            "Validation failed",
            error.issues.map((i) => ({ path: i.path.join("."), message: i.message }))
          )
        );
      }
      return next(error);
    }
  };
}