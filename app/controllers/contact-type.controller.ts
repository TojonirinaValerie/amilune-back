import { OrderByType, PaginationOptions } from "@/interfaces/pagination";
import ContactType from "@/models/contact-type.models";
import contactTypeService from "@/service/contact-type.service";
import { Request, Response, NextFunction } from "express";

class ContactTypeController {
  /**
   * @desc Get all contact types with pagination and search
   * @route GET /api/contact-types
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

      const result = await contactTypeService.getAll(paginationOption);

      res.handler.successResponse("Request successfully.", result);
      return;
    } catch (error) {
      next(error);
    }
  }
  /**
   * @desc Get all contact types without pagination and search
   * @route GET /api/contact-types/all
   */
  async getAlls(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await contactTypeService.getAlls();

      res.handler.successResponse("Request successfully.", result);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Get contact type by ID
   * @route GET /api/contact-types/:id
   */
  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const contactType = req.body.contactType as ContactType;

      res.handler.successResponse("Request successfully.", contactType);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Create contact type
   * @route POST /api/contact-types
   */
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const contactType = await contactTypeService.create(req.body);

      res.handler.successResponse(
        "Contact type created successfully.",
        contactType,
      );
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Update contact type
   * @route PUT /api/contact-types/:id
   */
  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const { contactType, ...data } = req.body;
      const updatedContactType = await contactTypeService.update(id, data);

      res.handler.successResponse(
        "Contact type updated successfully.",
        updatedContactType,
      );
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Soft delete contact type
   * @route DELETE /api/contact-types/:id
   */
  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;

      await contactTypeService.delete(id);

      res.handler.successResponse("Contact type deleted successfully.");
      return;
    } catch (error) {
      next(error);
    }
  }
}

export default new ContactTypeController();
