import shippingAgentWarehousePackageTypeService from "@/service/shipping-agent-warehouse-package-type.service";
import { Request, Response, NextFunction } from "express";

class ShippingAgentWarehousePackageTypeController {
  /**
   * @desc Get all package types of a warehouse
   * @route GET /shipping-agents/warehouses/:id/package-types
   * @access Public
   */
  async getPackageTypes(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params as { id: string };

      const packageTypes =
        await shippingAgentWarehousePackageTypeService.getAllPackageTypes(id);

      res.handler.successResponse("Request successfully.", packageTypes);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Add multiple package types to a warehouse
   * @route POST /shipping-agents/warehouses/:id/package-types
   * @access Public
   */
  async addPackageTypes(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params as { id: string };
      const { packageTypes } = req.body;

      const result =
        await shippingAgentWarehousePackageTypeService.addPackageTypes(
          id,
          packageTypes,
        );

      res.handler.successResponse("Package types added successfully", result);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Delete multiple package types from a warehouse
   * @route DELETE /shipping-agents/warehouses/:id/package-types
   * @access Public
   */
  async deletePackageTypes(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params as { id: string };
      const { packageTypeIds } = req.body;

      const deletedCount =
        await shippingAgentWarehousePackageTypeService.deletePackageTypes(
          id,
          packageTypeIds,
        );

      res.handler.successResponse(
        `${deletedCount} package type(s) deleted successfully`,
        deletedCount,
      );
      return;
    } catch (error) {
      next(error);
    }
  }
}

export default new ShippingAgentWarehousePackageTypeController();
