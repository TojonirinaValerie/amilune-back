
import { OrderByType, PaginationOptions } from "@/interfaces/pagination";
import ShipmentType from "@/models/shipment-type.model";
import shipmentTypeService from "@/service/shipment-type.service";
import { Request, Response, NextFunction } from "express";

class ShipmentTypeController {
  /**
   * @desc Get all shipment types with pagination and search
   * @route GET /api/shipment-types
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

      const result = await shipmentTypeService.getAll(paginationOption);

      res.handler.successResponse("Request successfully.", result);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Get shipment type by ID
   * @route GET /api/shipment-types/:id
   */
  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const shipmentType = req.body.shipmentType as ShipmentType;

      res.handler.successResponse("Request successfully.", shipmentType);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Create shipment type
   * @route POST /api/shipment-types
   */
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const shipmentType = await shipmentTypeService.create(req.body);

      res.handler.successResponse(
        "Shipment type created successfully.",
        shipmentType,
      );
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Update shipment type
   * @route PUT /api/shipment-types/:id
   */
  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const { shipmentType, ...data } = req.body;

      const updatedShipmentType = await shipmentTypeService.update(id, data);

      res.handler.successResponse(
        "Shipment type updated successfully.",
        updatedShipmentType,
      );
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Soft delete shipment type
   * @route DELETE /api/shipment-types/:id
   */
  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;

      await shipmentTypeService.delete(id);

      res.handler.successResponse(
        "Shipment type deleted successfully.",
      );
      return;
    } catch (error) {
      next(error);
    }
  }
}

export default new ShipmentTypeController();
