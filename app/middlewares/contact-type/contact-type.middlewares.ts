import { ContactTypeEnum } from "@/enum/contact-type.enum";
import { MiddlewareFindProps } from "@/interfaces/utils.interface";
import ContactType from "@/models/contact-type.models";
import contactTypeRepository from "@/repository/contact-type.repository";
import contactTypeService from "@/service/contact-type.service";
import AppError from "@/utils/app-error";
import { RequestHandler, Request, Response, NextFunction } from "express";

export default class ContactTypeMiddleware {
  /**
   * Find contact type by ID
   */
  static findContactType = ({
    key,
    attribut,
    dataType = "params",
  }: MiddlewareFindProps): RequestHandler => {
    return async (req: Request, res: Response, next: NextFunction) => {
      try {
        const id = req[dataType][attribut] as string;

        const contactType = await contactTypeService.getById(id);

        req.body = {
          ...req.body,
          [key]: contactType,
        };

        next();
      } catch (error) {
        next(error);
      }
    };
  };

  /**
   * Check if contact type name already exists
   */
  static checkContactTypeNameExists = (key?: string): RequestHandler => {
    return async (req, res, next) => {
      try {
        const name = req.body.name as string;

        // Aucun nom à vérifier lors d'une mise à jour partielle
        if (!name) {
          return next();
        }

        const existingContactType =
          await contactTypeRepository.findByName(name);

        if (existingContactType) {
          // Pour create
          if (!key) {
            throw new AppError("Contact type name already exists", 409);
          }

          // Pour update
          const contactType = req.body[key] as ContactType;

          if (contactType && existingContactType.id !== contactType.id) {
            throw new AppError("Contact type name already exists", 409);
          }
        }

        next();
      } catch (error) {
        next(error);
      }
    };
  };

  static validateContactTypeType: RequestHandler = (req, res, next) => {
    try {
      const type = req.body.type;

      // Autoriser l'absence du type pour les PUT partiels
      if (type === undefined) {
        return next();
      }

      if (!Object.values(ContactTypeEnum).includes(type)) {
        throw new AppError("Invalid contact type", 400);
      }

      next();
    } catch (error) {
      next(error);
    }
  };
}
