import dbSequelize from "@/db-config";
import { OrderByType, PaginationOptions } from "@/interfaces/pagination";
import ShippingAgent from "@/models/shipping-agent.model";
import shippingAgentService from "@/service/shipping-agent.service";
import { Request, Response, NextFunction } from "express";

class ShippingAgentController {
  /**
   * @desc Get all shipping agents with pagination and search
   * @route GET /api/shipping-agents
   */
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const query = req.query;
      let paginationOption: PaginationOptions = {
        page: parseInt(query.page as string) || 1,
        limit: parseInt(query.limit as string) || 10,
        sortBy: (query.sortBy as string) || "createdAt",
        order: (query.order?.toString() as OrderByType) || "DESC",
        search: query.search?.toString() || "",
      };

      const result = await shippingAgentService.getAll(paginationOption);

      res.handler.successResponse("Request successfully.", result);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Get shipping agent by ID
   * @route GET /api/shipping-agents/:id
   */
  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const shippingAgent = req.body.shippingAgent as ShippingAgent;

      res.handler.successResponse("Request successfully.", shippingAgent);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Create shipping agent
   * @route POST /api/shipping-agents
   */
  async create(req: Request, res: Response, next: NextFunction) {
    const t = await dbSequelize.transaction();
    try {
      const shippingAgent = await shippingAgentService.create(req.body, {
        transaction: t,
      });

      await t.commit();
      res.handler.successResponse(
        "Shipping agent created successfully.",
        shippingAgent,
      );
      return;
    } catch (error) {
      await t.rollback();
      next(error);
    }
  }

  /**
   * @desc Update shipping agent
   * @route PUT /api/shipping-agents/:id
   */
  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const { shippingAgent, ...data } = req.body;
      const updateShippingAgent = await shippingAgentService.update(id, data);

      res.handler.successResponse(
        "Shipping agent updated successfully.",
        shippingAgent,
      );
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Soft delete shipping agent
   * @route DELETE /api/shipping-agents/:id
   */
  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      await shippingAgentService.delete(id);

      res.handler.successResponse("Shipping agent deleted successfully.");
      return;
    } catch (error) {
      next(error);
    }
  }
}

export default new ShippingAgentController();
