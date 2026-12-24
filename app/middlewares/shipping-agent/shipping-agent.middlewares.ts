import { DataType, MiddlewareFindProps } from "@/interfaces/utils.interface";
import ShippingAgent from "@/models/shipping-agent.model";
import shippingAgentRepository from "@/repository/shipping-agent.repository";
import shippingAgentService from "@/service/shipping-agent.service";
import AppError from "@/utils/app-error";
import { RequestHandler, Request, Response, NextFunction } from "express";

class ShippingAgentMiddleware {
  findShippingAgent = ({
    key,
    attribut,
    dataType = "params",
  }: MiddlewareFindProps): RequestHandler => {
    return async (req: Request, res: Response, next: NextFunction) => {
      try {
        const id = req[dataType][attribut] as string;
        const shippingAgent = await shippingAgentService.getById(id);

        req.body = {
          ...req.body,
          [key]: shippingAgent,
        };
        next();
      } catch (error) {
        next(error);
      }
    };
  };

  checkShippingAgentNameExists = (key?: string): RequestHandler => {
    return async (req, res, next) => {
      try {
        const name = req.body.shippingAgent.name as string;

        // Aucun nom à vérifier lors d'une mise à jour partielle
        if (!name) {
          return next();
        }

        const existingAgent = await shippingAgentRepository.findByName(name);

        if (existingAgent) {
          // Pour create
          if (!key) {
            throw new AppError("Shipping agent name already exists", 409);
          }

          // Pour update
          const shippingAgent = req.body[key] as ShippingAgent;
          if (shippingAgent && existingAgent.id !== shippingAgent.id) {
            throw new AppError("Shipping agent name already exists", 409);
          }
        }

        next();
      } catch (error) {
        next(error);
      }
    };
  };
}

export default new ShippingAgentMiddleware();
