import { NextFunction, Request, Response } from "express";
import { ZodError, ZodType } from "zod";
import { BadRequestError } from "../common/error";

export const validate =
  /*

  validate middleware will be act as validation for every request before reach to controller.
  It will take a schema first from (validation.ts) in every modules then return and express middleware
  and validate it. If there's an errors then it will throws an exception message (default "Validation Error")
  either from zod or not

  */
  (schema: ZodType) => (req: Request, res: Response, next: NextFunction) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (err: any) {
      if (err instanceof ZodError) {
        const message = err.issues[0]?.message || "Validation error";
        return next(new BadRequestError(message));
      }
      next(err);
    }
  };
