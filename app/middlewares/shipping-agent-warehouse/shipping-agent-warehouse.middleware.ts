import ShippingAgentWarehouseService from "@/service/shipping-agent-warehouse.service";
import shippingAgentWarehouseRepository from "@/repository/shipping-agent-warehouse.repository";
import ShippingAgent from "@/models/shipping-agent.model";
import ShipmentType from "@/models/shipment-type.model";
import shippingAgentRepository from "@/repository/shipping-agent.repository";
import shipmentTypeRepository from "@/repository/shipment-type.repository";
import AppError from "@/utils/app-error";
import { RequestHandler } from "express";
import ShippingAgentWarehouse from "@/models/shipping-agent-warehouse.models";
import { DataType, MiddlewareFindProps } from "@/interfaces/utils.interface";

class ShippingAgentWarehouseMiddleware {
  /**
   * Find shipping agent warehouse by ID
   */
  findShippingAgentWarehouse = ({
    key,
    attribut,
    dataType = "params",
  }: MiddlewareFindProps): RequestHandler => {
    return async (req, res, next) => {
      try {
        const id = req[dataType].id as string;

        const warehouse = await ShippingAgentWarehouseService.getById(id);

        req.body = {
          ...req.body,
          [key]: warehouse,
        };

        next();
      } catch (error) {
        next(error);
      }
    };
  };

  /**
   * Check if warehouse address already exists
   */
  checkAddressExists = (key?: string): RequestHandler => {
    return async (req, res, next) => {
      try {
        const address = req.body.address as string;
        const shippingAgent = req.body.shippingAgent as ShippingAgent;
        const shipmentType = req.body.shipmentType as ShipmentType;

        // No address to check during partial update
        if (!address) {
          return next();
        }

        const existingWarehouse =
          await shippingAgentWarehouseRepository.findOne({
            address,
            shippingAgentId: shippingAgent.id,
            shipmentTypeId: shipmentType.id,
          });

        if (existingWarehouse) {
          // Create
          if (!key) {
            throw new AppError(
              "Shipping agent warehouse address already exists",
              409,
            );
          }

          // Update
          const warehouse = req.body[key] as ShippingAgentWarehouse;

          if (warehouse && existingWarehouse.id !== warehouse.id) {
            throw new AppError(
              "Shipping agent warehouse address already exists",
              409,
            );
          }
        }

        next();
      } catch (error) {
        next(error);
      }
    };
  };

  //   /**
  //    * Validate shipping agent existence
  //    */
  //   validateShippingAgent: RequestHandler = async (req, res, next) => {
  //     try {
  //       const shippingAgentId = req.body.shippingAgentId;

  //       if (shippingAgentId === undefined) {
  //         return next();
  //       }

  //       const shippingAgent =
  //         await shippingAgentRepository.findById(shippingAgentId);

  //       if (!shippingAgent) {
  //         throw new AppError("Shipping agent not found", 404);
  //       }

  //       next();
  //     } catch (error) {
  //       next(error);
  //     }
  //   };

  //   /**
  //    * Validate shipment type existence
  //    */
  //   validateShipmentType: RequestHandler = async (req, res, next) => {
  //     try {
  //       const shipmentTypeId = req.body.shipmentTypeId;

  //       if (shipmentTypeId === undefined) {
  //         return next();
  //       }

  //       const shipmentType =
  //         await shipmentTypeRepository.findById(shipmentTypeId);

  //       if (!shipmentType) {
  //         throw new AppError("Shipment type not found", 404);
  //       }

  //       next();
  //     } catch (error) {
  //       next(error);
  //     }
  //   };

  /**
   * Validate price
   */
  validatePrice: RequestHandler = (req, res, next) => {
    try {
      const { price } = req.body;

      if (price !== undefined && (typeof price !== "number" || price < 0)) {
        throw new AppError("Price must be a positive number", 400);
      }

      next();
    } catch (error) {
      next(error);
    }
  };
}
export default new ShippingAgentWarehouseMiddleware();
