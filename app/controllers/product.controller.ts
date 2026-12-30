import { OrderByType, PaginationOptions } from "@/interfaces/pagination";
import Product from "@/models/product.models";
import productService from "@/service/product.service";
import { Request, Response, NextFunction } from "express";

class ProductController {
  /**
   * @desc Get all products with pagination, search and category filter
   * @route GET /api/products
   */
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const query = req.query;

      const paginationOption: PaginationOptions & { categoryId?: string } = {
        page: parseInt(query.page as string) || 1,
        limit: parseInt(query.limit as string) || 10,
        sortBy: (query.sortBy as string) || "createdAt",
        order: (query.order?.toString() as OrderByType) || "DESC",
        search: query.search?.toString() || "",
        categoryId: query.categoryId?.toString() || undefined,
      };

      const result = await productService.getAll(paginationOption);

      res.handler.successResponse("Request successfully.", result);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Get all products without pagination and search
   * @route GET /api/products/all
   */
  async getAlls(req: Request, res: Response, next: NextFunction) {
    try {
      const productCategoryId = req.query.categoryId?.toString() || undefined

      const result = await productService.getAlls(productCategoryId);

      res.handler.successResponse("Request successfully.", result);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Get product by ID
   * @route GET /api/products/:id
   */
  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const product = req.body.product as Product;

      res.handler.successResponse("Request successfully.", product);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Create product
   * @route POST /api/products
   */
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const product = await productService.create(req.body);

      res.handler.successResponse("Product created successfully.", product);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Update product
   * @route PUT /api/products/:id
   */
  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const { product, ...data } = req.body;

      const updatedProduct = await productService.update(id, data);

      res.handler.successResponse(
        "Product updated successfully.",
        updatedProduct,
      );
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Soft delete product
   * @route DELETE /api/products/:id
   */
  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;

      await productService.softDelete(id);

      res.handler.successResponse("Product deleted successfully.");
      return;
    } catch (error) {
      next(error);
    }
  }
}

export default new ProductController();
