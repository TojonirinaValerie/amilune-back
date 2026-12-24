import { MiddlewareFindProps } from "@/interfaces/utils.interface";
import PackageType from "@/models/package-type.model";
import packageTypeRepository from "@/repository/package-type.repository";
import packageTypeService from "@/service/package-type.service";
import AppError from "@/utils/app-error";
import { RequestHandler, Request, Response, NextFunction } from "express";

export default class PackageTypeMiddleware {
  /**
   * Find package type by ID
   */
  static findPackageType = ({
    key,
    attribut,
    dataType = "params",
  }: MiddlewareFindProps): RequestHandler => {
    return async (req: Request, res: Response, next: NextFunction) => {
      try {
        const id = req.params.id as string;

        const packageType = await packageTypeService.getById(id);

        req.body = {
          ...req.body,
          [key]: packageType,
        };

        next();
      } catch (error) {
        next(error);
      }
    };
  };

  /**
   * Check if package type name already exists
   */
  static checkPackageTypeNameExists = (key?: string): RequestHandler => {
    return async (req, res, next) => {
      try {
        const name = req.body.name as string;

        // Aucun nom à vérifier lors d'une mise à jour partielle
        if (!name) {
          return next();
        }

        const existingPackageType =
          await packageTypeRepository.findByName(name);

        if (existingPackageType) {
          // Pour create
          if (!key) {
            throw new AppError("Package type name already exists", 409);
          }

          // Pour update
          const packageType = req.body[key] as PackageType;

          if (packageType && existingPackageType.id !== packageType.id) {
            throw new AppError("Package type name already exists", 409);
          }
        }

        next();
      } catch (error) {
        next(error);
      }
    };
  };
}
