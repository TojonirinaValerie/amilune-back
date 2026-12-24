import { DataType, MiddlewareFindProps } from "@/interfaces/utils.interface";
import ShipmentType from "@/models/shipment-type.model";
import shipmentTypeRepository from "@/repository/shipment-type.repository";
import shipmentTypeService from "@/service/shipment-type.service";
import AppError from "@/utils/app-error";
import { RequestHandler, Request, Response, NextFunction } from "express";

class ShipmentTypeMiddleware {
  /**
   * Find shipment type by ID
   */
  findShipmentType = ({
    key,
    attribut,
    dataType = "params",
  }: MiddlewareFindProps): RequestHandler => {
    return async (req: Request, res: Response, next: NextFunction) => {
      try {
        let id = req[dataType][attribut];

        const shipmentType = await shipmentTypeService.getById(id);

        req.body = {
          ...req.body,
          [key]: shipmentType,
        };

        next();
      } catch (error) {
        next(error);
      }
    };
  };

  /**
   * Check if shipment type name already exists
   */
  checkShipmentTypeNameExists = (key?: string): RequestHandler => {
    return async (req, res, next) => {
      try {
        const name = req.body.name as string;

        // Aucun nom à vérifier lors d'une mise à jour partielle
        if (!name) {
          return next();
        }

        const existingShipmentType =
          await shipmentTypeRepository.findByName(name);

        if (existingShipmentType) {
          // Pour create
          if (!key) {
            throw new AppError("Shipment type name already exists", 409);
          }

          // Pour update
          const shipmentType = req.body[key] as ShipmentType;

          if (shipmentType && existingShipmentType.id !== shipmentType.id) {
            throw new AppError("Shipment type name already exists", 409);
          }
        }

        next();
      } catch (error) {
        next(error);
      }
    };
  };
}

export default new ShipmentTypeMiddleware();
