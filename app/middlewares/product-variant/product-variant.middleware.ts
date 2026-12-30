import ProductVariantService from "@/service/product-variant.service";
import productVariantRepository from "@/repository/product-variant.repository";
import ProductVariant from "@/models/product-variant.model";
import AppError from "@/utils/app-error";
import { MiddlewareFindProps } from "@/interfaces/utils.interface";
import { RequestHandler } from "express";
import currencyService from "@/service/currency.service";

class ProductVariantMiddleware {
  /**
   * Find product variant by ID
   */
  findProductVariant = ({
    key,
    dataType = "params",
    attribut,
  }: MiddlewareFindProps): RequestHandler => {
    return async (req, res, next) => {
      try {
        const id = req[dataType][attribut] as string;

        const variant = await ProductVariantService.getById(id);

        req.body = {
          ...req.body,
          [key]: variant,
        };

        next();
      } catch (error) {
        next(error);
      }
    };
  };

  /**
   * Check if variant name already exists for the same product
   */
  checkNameExists = (key?: string): RequestHandler => {
    return async (req, res, next) => {
      try {
        const name = req.body.name as string;

        // No name to check during partial update
        if (!name) {
          return next();
        }

        const productId = req.body.product?.id || req.body.productId;

        if (!productId) {
          throw new AppError("Product ID is required", 400);
        }

        const existingVariant = await productVariantRepository.findByName(
          productId,
          name,
        );

        if (existingVariant) {
          // Create
          if (!key) {
            throw new AppError("Product variant name already exists", 409);
          }

          // Update
          const variant = req.body[key] as ProductVariant;

          if (variant && existingVariant.id !== variant.id) {
            throw new AppError("Product variant name already exists", 409);
          }
        }

        next();
      } catch (error) {
        next(error);
      }
    };
  };

  /**
   * Validate price
   */
  validatePrice: RequestHandler = (req, res, next) => {
    try {
      const { price } = req.body;

      if (
        price !== undefined &&
        (typeof price !== "number" || !Number.isFinite(price) || price <= 0)
      ) {
        throw new AppError("Price must be a number greater than 0", 400);
      }

      next();
    } catch (error) {
      next(error);
    }
  };

  /**
   * Validate weight and dimensions
   */
  validateMeasurements: RequestHandler = (req, res, next) => {
    try {
      const { weight, length, width, height } = req.body;

      const measurements = {
        weight,
        length,
        width,
        height,
      };

      for (const [key, value] of Object.entries(measurements)) {
        if (
          value !== undefined &&
          value !== null &&
          (typeof value !== "number" || !Number.isFinite(value) || value <= 0)
        ) {
          throw new AppError(`${key} must be a number greater than 0`, 400);
        }
      }

      next();
    } catch (error) {
      next(error);
    }
  };

  /**
   * Validate isDefault
   */
  validateIsDefault: RequestHandler = (req, res, next) => {
    try {
      const { isDefault } = req.body;

      if (isDefault !== undefined && typeof isDefault !== "boolean") {
        throw new AppError("isDefault must be a boolean", 400);
      }

      next();
    } catch (error) {
      next(error);
    }
  };

  /**
   * Validate currency
   */
  validateCurrency: RequestHandler = async (req, res, next) => {
    try {
      const { currency } = req.body;

      if (currency === undefined) {
        return next();
      }

      await currencyService.getCurrencyDetailByIsoCode(currency);

      next();
    } catch (error) {
      next(error);
    }
  };
}

export default new ProductVariantMiddleware();
