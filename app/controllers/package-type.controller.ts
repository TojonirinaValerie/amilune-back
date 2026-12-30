import { OrderByType, PaginationOptions } from "@/interfaces/pagination";
import PackageType from "@/models/package-type.model";
import packageTypeService from "@/service/package-type.service";
import { Request, Response, NextFunction } from "express";

class PackageTypeController {
  /**
   * @desc Get all package types with pagination and search
   * @route GET /api/package-types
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

      const result = await packageTypeService.getAll(paginationOption);

      res.handler.successResponse("Request successfully.", result);
      return;
    } catch (error) {
      next(error);
    }
  }
  /**
   * @desc Get all package types without pagination and search
   * @route GET /api/package-types
   */
  async getAlls(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await packageTypeService.getAlls();

      res.handler.successResponse("Request successfully.", result);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Get package type by ID
   * @route GET /api/package-types/:id
   */
  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const packageType = req.body.packageType as PackageType;

      res.handler.successResponse("Request successfully.", packageType);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Create package type
   * @route POST /api/package-types
   */
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const packageType = await packageTypeService.create(req.body);

      res.handler.successResponse(
        "Package type created successfully.",
        packageType,
      );
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Update package type
   * @route PUT /api/package-types/:id
   */
  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const { packageType, ...data } = req.body;

      const updatedPackageType = await packageTypeService.update(id, data);

      res.handler.successResponse(
        "Package type updated successfully.",
        updatedPackageType,
      );
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Soft delete package type
   * @route DELETE /api/package-types/:id
   */
  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;

      await packageTypeService.softDelete(id);

      res.handler.successResponse("Package type deleted successfully.");
      return;
    } catch (error) {
      next(error);
    }
  }
}

export default new PackageTypeController();
