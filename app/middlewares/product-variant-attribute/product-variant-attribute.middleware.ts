import { MiddlewareFindProps } from "@/interfaces/utils.interface";
import ProductVariant from "@/models/product-variant.model";
import ProductVariantAttribute from "@/models/product-variant-attribute.model";
import productVariantAttributeRepository from "@/repository/product-variant-attribute.repository";
import productVariantAttributeService from "@/service/product-variant-attribute.service";
import AppError from "@/utils/app-error";
import { RequestHandler } from "express";

class ProductVariantAttributeMiddleware {
  /**
   * Find product variant attribute by ID
   */
  findProductVariantAttribute = ({
    key,
    attribut,
    dataType = "params",
  }: MiddlewareFindProps): RequestHandler => {
    return async (req, res, next) => {
      try {
        const id = req[dataType][attribut] as string;

        const attribute = await productVariantAttributeService.getById(id);

        req.body = {
          ...req.body,
          [key]: attribute,
        };

        next();
      } catch (error) {
        next(error);
      }
    };
  };

  /**
   * Check if product attribute already exists for this variant
   */
  checkAttributeExists = (key?: string): RequestHandler => {
    return async (req, res, next) => {
      try {
        const productAttributeId = req.body.productAttributeId as string;
        const productVariant = req.body.productVariant as ProductVariant;

        // No attribute to check during partial update
        if (productAttributeId === undefined) {
          return next();
        }

        if (
          typeof productAttributeId !== "string" ||
          !productAttributeId.trim()
        ) {
          throw new AppError("Product attribute is required", 400);
        }

        const existingAttribute =
          await productVariantAttributeRepository.findByProductAttributeId(
            productAttributeId.trim(),
            productVariant.id,
          );

        if (existingAttribute) {
          // Create
          if (!key) {
            throw new AppError("Product variant attribute already exists", 409);
          }

          // Update
          const attribute = req.body[key] as ProductVariantAttribute;

          if (existingAttribute.id !== attribute.id) {
            throw new AppError("Product variant attribute already exists", 409);
          }
        }

        // Normalize productAttributeId
        req.body.productAttributeId = productAttributeId.trim();

        next();
      } catch (error) {
        next(error);
      }
    };
  };

  /**
   * Validate attribute value
   */
  validateValue: RequestHandler = (req, res, next) => {
    try {
      const { value } = req.body;

      if (value !== undefined && (typeof value !== "string" || !value.trim())) {
        throw new AppError("Attribute value is required", 400);
      }

      if (value !== undefined) {
        req.body.value = value.trim();
      }

      next();
    } catch (error) {
      next(error);
    }
  };
}

export default new ProductVariantAttributeMiddleware();
