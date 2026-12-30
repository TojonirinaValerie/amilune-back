import { MiddlewareFindProps } from "@/interfaces/utils.interface";
import ProductCategory from "@/models/product-category.model";
import productCategoryRepository from "@/repository/product-category.repository";
import productCategoryService from "@/service/product-category.service";
import AppError from "@/utils/app-error";
import { RequestHandler, Request, Response, NextFunction } from "express";

export default class ProductCategoryMiddleware {
  /**
   * Find product category by ID
   */
  static findProductCategory = ({
    key,
    attribut,
    dataType = "params",
  }: MiddlewareFindProps): RequestHandler => {
    return async (req: Request, res: Response, next: NextFunction) => {
      try {
        const id = req[dataType][attribut] as string;

        const productCategory = await productCategoryService.getById(id);

        req.body = {
          ...req.body,
          [key]: productCategory,
        };

        next();
      } catch (error) {
        next(error);
      }
    };
  };

  /**
   * Check if product category name already exists
   */
  static checkProductCategoryNameExists = (key?: string): RequestHandler => {
    return async (req, res, next) => {
      try {
        const name = req.body.name as string;

        // Aucun nom à vérifier lors d'une mise à jour partielle
        if (!name) {
          return next();
        }

        const existingProductCategory =
          await productCategoryRepository.findByName(name);

        if (existingProductCategory) {
          // Pour create
          if (!key) {
            throw new AppError("Product category name already exists", 409);
          }

          // Pour update
          const productCategory = req.body[key] as ProductCategory;

          if (
            productCategory &&
            existingProductCategory.id !== productCategory.id
          ) {
            throw new AppError("Product category name already exists", 409);
          }
        }

        next();
      } catch (error) {
        next(error);
      }
    };
  };
}
