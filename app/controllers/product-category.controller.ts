import { OrderByType, PaginationOptions } from "@/interfaces/pagination";
import ProductCategory from "@/models/product-category.model";
import productCategoryService from "@/service/product-category.service";
import { Request, Response, NextFunction } from "express";

class ProductCategoryController {
  /**
   * @desc Get all product categories with pagination and search
   * @route GET /api/product-categories
   */
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const query = req.query;

      const paginationOption: PaginationOptions = {
        page: parseInt(query.page as string) || 1,
        limit: parseInt(query.limit as string) || 10,
        sortBy: (query.sortBy as string) || "createdAt",
        order: (query.order?.toString() as OrderByType) || "DESC",
        search: query.search?.toString() || "",
      };

      const result = await productCategoryService.getAll(paginationOption);

      res.handler.successResponse("Request successfully.", result);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Get all product categories without pagination
   * @route GET /api/product-categories/all
   */
  async getAlls(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await productCategoryService.getAlls();

      res.handler.successResponse("Request successfully.", result);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Get product category by ID
   * @route GET /api/product-categories/:id
   */
  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const productCategory = req.body.productCategory as ProductCategory;

      res.handler.successResponse("Request successfully.", productCategory);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Create product category
   * @route POST /api/product-categories
   */
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const productCategory = await productCategoryService.create(req.body);

      res.handler.successResponse(
        "Product category created successfully.",
        productCategory,
      );
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Update product category
   * @route PUT /api/product-categories/:id
   */
  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const { productCategory, ...data } = req.body;

      const updatedProductCategory = await productCategoryService.update(
        id,
        data,
      );

      res.handler.successResponse(
        "Product category updated successfully.",
        updatedProductCategory,
      );
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Delete product category
   * @route DELETE /api/product-categories/:id
   */
  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;

      await productCategoryService.softDelete(id);

      res.handler.successResponse("Product category deleted successfully.");
      return;
    } catch (error) {
      next(error);
    }
  }
}

export default new ProductCategoryController();
