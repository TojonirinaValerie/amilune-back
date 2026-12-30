import { OrderByType, PaginationOptions } from "@/interfaces/pagination";
import ProductVariant from "@/models/product-variant.model";
import productVariantService from "@/service/product-variant.service";
import { Request, Response, NextFunction } from "express";
import { dbSequelize } from "@/db-config";
import Product from "@/models/product.models";

class ProductVariantController {
  /**
   * @desc Get all product variants with pagination and search
   * @route GET /api/product-variants
   */
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const query = req.query;
      const product: Product = req.body.product;

      const paginationOption: PaginationOptions & {
        productId?: string;
      } = {
        page: parseInt(query.page as string) || 1,
        limit: parseInt(query.limit as string) || 10,
        sortBy: (query.sortBy as string) || "createdAt",
        order: (query.order?.toString() as OrderByType) || "DESC",
        search: query.search?.toString() || "",
        productId: product.id.toString(),
      };

      const result = await productVariantService.getAll(paginationOption);

      res.handler.successResponse("Request successfully.", result);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Get all product variants without pagination
   * @route GET /api/product-variants/all
   */
  async getAlls(req: Request, res: Response, next: NextFunction) {
    try {
      const query = req.query;
      const product: Product = req.body.product;
      const paginationOption: PaginationOptions & {
        productId?: string;
      } = {
        page: 1,
        limit: 10,
        sortBy: (query.sortBy as string) || "createdAt",
        order: (query.order?.toString() as OrderByType) || "ASC",
        search: query.search?.toString() || "",
        productId: product.id,
      };

      const result = await productVariantService.getAlls(paginationOption);

      res.handler.successResponse("Request successfully.", result);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Get product variant by ID
   * @route GET /api/product-variants/:id
   */
  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const variant = req.body.productVariant as ProductVariant;

      res.handler.successResponse("Request successfully.", variant);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Create product variant
   * @route POST /api/product-variants
   */
  async create(req: Request, res: Response, next: NextFunction) {
    const transaction = await dbSequelize.transaction();

    try {
      const product: Product = req.body.product;
      const data = {
        ...req.body,
        productId: product.id,
      };

      const variant = await productVariantService.create(data, {
        transaction,
      });

      await transaction.commit();

      res.handler.successResponse(
        "Product variant created successfully.",
        variant,
      );
    } catch (error) {
      await transaction.rollback();

      next(error);
    }
  }

  /**
   * @desc Update product variant
   * @route PUT /api/product-variants/:id
   */
  async update(req: Request, res: Response, next: NextFunction) {
    const transaction = await dbSequelize.transaction();
    try {
      const productVariant: ProductVariant = req.body.productVariant;
      //   const product: Product = req.body.product;
      const data = { ...req.body };

      delete data.productVariant;
      delete data.product;

      const variant = await productVariantService.update(
        productVariant.id,
        data,
        { transaction },
      );

      await transaction.commit();
      res.handler.successResponse(
        "Product variant updated successfully.",
        variant,
      );
    } catch (error) {
      await transaction.rollback();
      next(error);
    }
  }

  /**
   * @desc Soft delete product variant
   * @route DELETE /api/product-variants/:id
   */
  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;

      await productVariantService.softDelete(id);

      res.handler.successResponse("Product variant deleted successfully.");
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Permanently delete product variant
   * @route DELETE /api/product-variants/:id/permanent
   */
  async permanentDelete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;

      await productVariantService.delete(id);

      res.handler.successResponse(
        "Product variant permanently deleted successfully.",
      );
      return;
    } catch (error) {
      next(error);
    }
  }
}

export default new ProductVariantController();
