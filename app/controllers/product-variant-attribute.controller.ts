import { OrderByType, PaginationOptions } from "@/interfaces/pagination";
import ProductVariantAttribute from "@/models/product-variant-attribute.model";
import productVariantAttributeService from "@/service/product-variant-attribute.service";
import { Request, Response, NextFunction } from "express";

class ProductVariantAttributeController {
  /**
   * @desc Get all product variant attributes with pagination and search
   * @route GET /api/products/:id/variants/:variantId/attributes
   */
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const query = req.query;

      const paginationOption: PaginationOptions = {
        page: parseInt(query.page as string) || 1,
        limit: parseInt(query.limit as string) || 10,
        sortBy: (query.sortBy as string) || "name",
        order: (query.order?.toString() as OrderByType) || "ASC",
        search: query.search?.toString() || "",
      };

      const result = await productVariantAttributeService.getAll({
        ...paginationOption,
        productVariantId: req.params.variantId as string,
      });

      res.handler.successResponse("Request successfully.", result);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Get all product variant attributes without pagination
   * @route GET /api/products/:id/variants/:variantId/attributes/all
   */
  async getAlls(req: Request, res: Response, next: NextFunction) {
    try {
      const query = req.query;

      const paginationOption: PaginationOptions = {
        page: 1,
        limit: 0,
        sortBy: (query.sortBy as string) || "name",
        order: (query.order?.toString() as OrderByType) || "ASC",
        search: query.search?.toString() || "",
      };

      const result = await productVariantAttributeService.getAlls({
        ...paginationOption,
        productVariantId: req.params.variantId as string,
      });

      res.handler.successResponse("Request successfully.", result);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Get product variant attribute by ID
   * @route GET /api/products/:id/variants/:variantId/attributes/:attributeId
   */
  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const attribute = req.body.attribute as ProductVariantAttribute;

      res.handler.successResponse("Request successfully.", attribute);
      return;
    } catch (error) {
      next(error);
    }
  }
  /**
   * @desc Create product variant attribute
   * @route POST /api/products/:id/variants/:variantId/attributes
   */
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const productVariant = req.body.productVariant;

      const attribute = await productVariantAttributeService.create({
        productVariantId: productVariant.id,
        productAttributeId: req.body.productAttributeId,
        value: req.body.value,
      });

      res.handler.successResponse(
        "Product variant attribute created successfully.",
        attribute,
      );
      return;
    } catch (error) {
      next(error);
    }
  }
  /**
   * @desc Update product variant attribute
   * @route PUT /api/products/:id/variants/:variantId/attributes/:attributeId
   */
  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const attribute = req.body.attribute as ProductVariantAttribute;
      const { attribute: _, productVariant: __, ...data } = req.body;

      const updatedAttribute = await productVariantAttributeService.update(
        attribute.id,
        data,
      );

      res.handler.successResponse(
        "Product variant attribute updated successfully.",
        updatedAttribute,
      );
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Soft delete product variant attribute
   * @route DELETE /api/products/:id/variants/:variantId/attributes/:attributeId
   */
  async softDelete(req: Request, res: Response, next: NextFunction) {
    try {
      const attribute = req.body.attribute as ProductVariantAttribute;

      await productVariantAttributeService.softDelete(attribute.id);

      res.handler.successResponse(
        "Product variant attribute deleted successfully.",
      );
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Permanently delete product variant attribute
   * @route DELETE /api/products/:id/variants/:variantId/attributes/:attributeId/permanent
   */
  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const attribute = req.body.attribute as ProductVariantAttribute;

      await productVariantAttributeService.delete(attribute.id);

      res.handler.successResponse(
        "Product variant attribute permanently deleted successfully.",
      );
      return;
    } catch (error) {
      next(error);
    }
  }
}

export default new ProductVariantAttributeController();
