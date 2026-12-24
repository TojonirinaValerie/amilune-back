import seedService from "@/service/seed/seed.service";
import { NextFunction, Response, Request } from "express";

export const seedData = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const response = await seedService.generateData();
    res.handler.successResponse("Request successfully", response);
    return;
  } catch (err) {
    next(err);
  }
};

export const clearData = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const response = await seedService.clearData();
    res.handler.successResponse("Request successfully", response);
    return;
  } catch (err) {
    next(err);
  }
};
