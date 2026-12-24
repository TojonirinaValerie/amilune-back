import dbSequelize from "@/db-config";
import { OrderByType, PaginationOptions } from "@/interfaces/pagination";
import ShippingAgentWarehouse from "@/models/shipping-agent-warehouse.models";
import shippingAgentWarehouseService from "@/service/shipping-agent-warehouse.service";
import { Request, Response, NextFunction } from "express";

class ShippingAgentWarehouseController {
  /**
   * @desc Get all shipping agent warehouses with pagination and search
   * @route GET /api/shipping-agent-warehouses
   */
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const query = req.query;

      const paginationOption: PaginationOptions & {
        shippingAgentId?: string;
        shipmentTypeId?: string;
        isExpress?: boolean;
      } = {
        page: parseInt(query.page as string) || 1,
        limit: parseInt(query.limit as string) || 10,
        sortBy: (query.sortBy as string) || "createdAt",
        order: (query.order?.toString() as OrderByType) || "DESC",
        search: query.search?.toString() || "",
        shippingAgentId: query.shippingAgentId?.toString(),
        shipmentTypeId: query.shipmentTypeId?.toString(),
        isExpress:
          query.isExpress !== undefined
            ? query.isExpress.toString() === "true"
            : undefined,
      };

      const result =
        await shippingAgentWarehouseService.getAll(paginationOption);

      res.handler.successResponse("Request successfully.", result);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Get shipping agent warehouse by ID
   * @route GET /api/shipping-agent-warehouses/:id
   */
  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const warehouse = req.body.warehouse as ShippingAgentWarehouse;

      res.handler.successResponse("Request successfully.", warehouse);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Create shipping agent warehouse
   * @route POST /api/shipping-agent-warehouses
   */
  async create(req: Request, res: Response, next: NextFunction) {
    const t = await dbSequelize.transaction();
    try {
      const warehouse = await shippingAgentWarehouseService.create(req.body, {
        transaction: t,
      });

      await t.commit();
      res.handler.successResponse(
        "Shipping agent warehouse created successfully.",
        warehouse,
      );
      return;
    } catch (error) {
      await t.rollback();
      next(error);
    }
  }

  /**
   * @desc Update shipping agent warehouse
   * @route PUT /api/shipping-agent-warehouses/:id
   */
  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const { warehouse, ...data } = req.body;

      const updatedWarehouse = await shippingAgentWarehouseService.update(
        id,
        data,
      );

      res.handler.successResponse(
        "Shipping agent warehouse updated successfully.",
        updatedWarehouse,
      );
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Soft delete shipping agent warehouse
   * @route DELETE /api/shipping-agent-warehouses/:id
   */
  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;

      await shippingAgentWarehouseService.delete(id);

      res.handler.successResponse(
        "Shipping agent warehouse deleted successfully.",
      );
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Permanently delete shipping agent warehouse
   * @route DELETE /api/shipping-agent-warehouses/:id/permanent
   */
  async softDelete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;

      await shippingAgentWarehouseService.softDelete(id);

      res.handler.successResponse(
        "Shipping agent warehouse deleted successfully.",
      );
      return;
    } catch (error) {
      next(error);
    }
  }
}

export default new ShippingAgentWarehouseController();
