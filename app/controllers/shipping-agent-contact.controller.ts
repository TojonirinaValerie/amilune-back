import shippingAgentContactService from "@/service/shipping-agent-contact.service";
import { Request, Response, NextFunction } from "express";

class ShippingAgentContactController {
  /**
   * @desc Get all contacts of a shipping agent
   * @route GET /shipping-agents/:id/contacts
   * @access Public
   */
  async getContacts(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params as { id: string };

      const contacts = await shippingAgentContactService.getAllContacts(id);

      res.handler.successResponse("Request successfully.", contacts);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Add multiple contacts to a shipping agent
   * @route POST /shipping-agents/:id/contacts
   * @access Public
   */
  async addContacts(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params as { id: string };
      const { contacts } = req.body;

      const result = await shippingAgentContactService.addContacts(
        id,
        contacts,
      );

      res.handler.successResponse("Contacts added successfully", result);
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Delete multiple contacts from a shipping agent
   * @route DELETE /shipping-agents/:id/contacts
   * @access Public
   */
  async deleteContacts(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params as { id: string };
      const { contactIds } = req.body;

      const deletedCount = await shippingAgentContactService.deleteContacts(
        id,
        contactIds,
      );

      res.handler.successResponse(
        `${deletedCount} contact(s) deleted successfully`,
        deletedCount,
      );
      return;
    } catch (error) {
      next(error);
    }
  }
}

export default new ShippingAgentContactController();
