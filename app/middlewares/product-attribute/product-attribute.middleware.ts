import { MiddlewareFindProps } from "@/interfaces/utils.interface";
import ProductAttribute from "@/models/product-attribute.models";
import productAttributeRepository from "@/repository/product-attribute.repository";
import productAttributeService from "@/service/product-attribute.service";
import AppError from "@/utils/app-error";
import { RequestHandler, Request, Response, NextFunction } from "express";

export default class ProductAttributeMiddleware {
  /**
   * Find product attribute by ID
   */
  static findProductAttribute = ({
    key,
    attribut,
    dataType = "params",
  }: MiddlewareFindProps): RequestHandler => {
    return async (req: Request, res: Response, next: NextFunction) => {
      try {
        const id = req[dataType][attribut] as string;

        const productAttribute = await productAttributeService.getById(id);

        req.body = {
          ...req.body,
          [key]: productAttribute,
        };

        next();
      } catch (error) {
        next(error);
      }
    };
  };

  /**
   * Check if product attribute name already exists
   */
  static checkProductAttributeNameExists = (key?: string): RequestHandler => {
    return async (req, res, next) => {
      try {
        const name = req.body.name as string;

        // Aucun nom à vérifier lors d'une mise à jour partielle
        if (!name) {
          return next();
        }

        const existingProductAttribute =
          await productAttributeRepository.findByName(name);

        if (existingProductAttribute) {
          // Pour create
          if (!key) {
            throw new AppError("Product attribute name already exists", 409);
          }

          // Pour update
          const productAttribute = req.body[key] as ProductAttribute;

          if (
            productAttribute &&
            existingProductAttribute.id !== productAttribute.id
          ) {
            throw new AppError("Product attribute name already exists", 409);
          }
        }

        next();
      } catch (error) {
        next(error);
      }
    };
  };
}
