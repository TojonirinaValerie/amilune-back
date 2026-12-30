import { MiddlewareFindProps } from "@/interfaces/utils.interface";
import Product from "@/models/product.models";
import productCategoryRepository from "@/repository/product-category.repository";
import productService from "@/service/product.service";
import AppError from "@/utils/app-error";
import { RequestHandler, Request, Response, NextFunction } from "express";

export default class ProductMiddleware {
  /**
   * Find product by ID
   */
  static findProduct = ({
    key,
    attribut,
    dataType = "params",
  }: MiddlewareFindProps): RequestHandler => {
    return async (req: Request, res: Response, next: NextFunction) => {
      try {
        const id = req[dataType][attribut] as string;

        const product = await productService.getById(id);

        req.body = {
          ...req.body,
          [key]: product,
        };

        next();
      } catch (error) {
        next(error);
      }
    };
  };

  /**
   * Validate product weight and dimensions
   */
  static validateProductDimensions: RequestHandler = (req, res, next) => {
    try {
      const fields = [
        "defaultWeight",
        "defaultLength",
        "defaultWidth",
        "defaultHeight",
      ] as const;

      for (const field of fields) {
        const value = req.body[field];

        // Autoriser null et undefined
        if (value === null || value === undefined) {
          continue;
        }

        if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
          throw new AppError(
            `${field} must be a valid positive number or null`,
            400,
          );
        }
      }

      next();
    } catch (error) {
      next(error);
    }
  };
}
