
import { OrderByType, PaginationOptions } from "@/interfaces/pagination";
import ProductAttribute from "@/models/product-attribute.models";
import productAttributeService from "@/service/product-attribute.service";
import { Request, Response, NextFunction } from "express";

class ProductAttributeController {
  /**
   * @desc Get all product attributes with pagination and search
   * @route GET /api/product-attributes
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

      const result = await productAttributeService.getAll(
        paginationOption,
      );

      res.handler.successResponse("Request successfully.", result);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Get all product attributes without pagination
   * @route GET /api/product-attributes/all
   */
  async getAlls(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await productAttributeService.getAlls();

      res.handler.successResponse("Request successfully.", result);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Get product attribute by ID
   * @route GET /api/product-attributes/:id
   */
  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const productAttribute = req.body.productAttribute as ProductAttribute;

      res.handler.successResponse(
        "Request successfully.",
        productAttribute,
      );
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Create product attribute
   * @route POST /api/product-attributes
   */
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const productAttribute = await productAttributeService.create(
        req.body,
      );

      res.handler.successResponse(
        "Product attribute created successfully.",
        productAttribute,
      );
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Update product attribute
   * @route PUT /api/product-attributes/:id
   */
  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const { productAttribute, ...data } = req.body;

      const updatedProductAttribute =
        await productAttributeService.update(id, data);

      res.handler.successResponse(
        "Product attribute updated successfully.",
        updatedProductAttribute,
      );
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Delete product attribute
   * @route DELETE /api/product-attributes/:id
   */
  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;

      await productAttributeService.softDelete(id);

      res.handler.successResponse(
        "Product attribute deleted successfully.",
      );
      return;
    } catch (error) {
      next(error);
    }
  }
}

export default new ProductAttributeController();
