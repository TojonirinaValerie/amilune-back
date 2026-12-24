import shippingAgentContactController from "@/controllers/shipping-agent-contact.controller";
import ShippingAgentMiddleware from "@/middlewares/shipping-agent/shipping-agent.middlewares";
import { Router } from "express";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: ShippingAgentContacts
 *   description: Gestion des contacts des transitaires
 */

/**
 * @swagger
 * /shipping-agents/{id}/contacts:
 *   get:
 *     summary: Get all contacts of a shipping agent
 *     tags:
 *       - ShippingAgent
 *       - ShippingAgentContacts
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Shipping agent ID
 *     responses:
 *       200:
 *         description: Contacts retrieved successfully
 *       404:
 *         description: Shipping agent not found
 */
router.get(
  "/:id/contacts",
  ShippingAgentMiddleware.findShippingAgent({
    key: "shippingAgent",
    attribut: "id",
  }),
  shippingAgentContactController.getContacts,
);

/**
 * @swagger
 * /shipping-agents/{id}/contacts:
 *   post:
 *     summary: Add multiple contacts to a shipping agent
 *     tags:
 *       - ShippingAgent
 *       - ShippingAgentContacts
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - contacts
 *             properties:
 *               contacts:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - contactTypeId
 *                     - value
 *                   properties:
 *                     contactTypeId:
 *                       type: string
 *                       format: uuid
 *                     value:
 *                       type: string
 *           example:
 *             contacts:
 *               - contactTypeId: "uuid-1"
 *                 value: "+261 34 00 000 00"
 *               - contactTypeId: "uuid-2"
 *                 value: "contact@gmail.com"
 *     responses:
 *       201:
 *         description: Contacts added successfully
 *       400:
 *         description: Invalid contact data
 *       404:
 *         description: Shipping agent not found
 */
router.post(
  "/:id/contacts",
  ShippingAgentMiddleware.findShippingAgent({
    key: "shippingAgent",
    attribut: "id",
  }),
  shippingAgentContactController.addContacts,
);

/**
 * @swagger
 * /shipping-agents/{id}/contacts:
 *   delete:
 *     summary: Delete multiple contacts from a shipping agent
 *     tags:
 *       - ShippingAgent
 *       - ShippingAgentContacts
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - contactIds
 *             properties:
 *               contactIds:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: uuid
 *           example:
 *             contactIds:
 *               - "uuid-1"
 *               - "uuid-2"
 *     responses:
 *       200:
 *         description: Contacts deleted successfully
 *       404:
 *         description: Shipping agent not found
 */
router.delete(
  "/:id/contacts",
  ShippingAgentMiddleware.findShippingAgent({
    key: "shippingAgent",
    attribut: "id",
  }),
  shippingAgentContactController.deleteContacts,
);

export { router as shippingAgentContactRoutes };
