import { Router } from "express";
import shippingAgentController from "@/controllers/shipping-agent.controller";
import { validateRequiredFields } from "@/middlewares/request";
import ShippingAgentMiddleware from "@/middlewares/shipping-agent/shipping-agent.middlewares";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: ShippingAgent
 *   description: Shipping agent management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     ShippingAgent:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         name:
 *           type: string
 *           example: "ABC Logistics"
 *         logo:
 *           type: string
 *           example: "https://picsum.photos/200/300"
 *         isDeleted:
 *           type: boolean
 *           example: false
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *
 *     CreateShippingAgent:
 *       type: object
 *       required:
 *         - name
 *       properties:
 *         name:
 *           type: string
 *           example: "ABC Logistics"
 *
 *     UpdateShippingAgent:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           example: "ABC Logistics"
 */

/**
 * @swagger
 * /shipping-agents:
 *   get:
 *     summary: Get all shipping agents
 *     tags: [ShippingAgent]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search by shipping agent name
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [id, name, createdAt, updatedAt]
 *           default: createdAt
 *         description: Champ de tri
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [ASC, DESC]
 *           default: ASC
 *         description: sort order
 *     responses:
 *       200:
 *         description: Shipping agents retrieved successfully
 */
router.get("/", shippingAgentController.getAll);

/**
 * @swagger
 * /shipping-agents/{id}:
 *   get:
 *     summary: Get shipping agent by ID
 *     tags: [ShippingAgent]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Shipping agent retrieved successfully
 *       404:
 *         description: Shipping agent not found
 */
router.get(
  "/:id",
  [
    ShippingAgentMiddleware.findShippingAgent({
      key: "shippingAgent",
      attribut: "id",
    }),
  ],
  shippingAgentController.getById,
);

/**
 * @swagger
 * /shipping-agents:
 *   post:
 *     summary: Create shipping agent
 *     tags: [ShippingAgent]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - shippingAgent
 *               - contacts
 *             properties:
 *               shippingAgent:
 *                 type: object
 *                 required:
 *                   - name
 *                 properties:
 *                   name:
 *                     type: string
 *                     example: DHL
 *                   logo:
 *                     type: string
 *                     nullable: true
 *                     example: https://example.com/dhl-logo.png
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
 *                       example: "550e8400-e29b-41d4-a716-446655440000"
 *                     value:
 *                       type: string
 *                       example: "+261 34 12 345 67"
 *     responses:
 *       201:
 *         description: Shipping agent created successfully
 *       409:
 *         description: Shipping agent name already exists
 */
router.post(
  "/",
  [
    validateRequiredFields(["shippingAgent", "contacts"]),
    ShippingAgentMiddleware.checkShippingAgentNameExists(),
  ],
  shippingAgentController.create,
);

/**
 * @swagger
 * /shipping-agents/{id}:
 *   put:
 *     summary: Update shipping agent
 *     tags: [ShippingAgent]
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
 *             $ref: '#/components/schemas/UpdateShippingAgent'
 *     responses:
 *       200:
 *         description: Shipping agent updated successfully
 *       404:
 *         description: Shipping agent not found
 *       409:
 *         description: Shipping agent name already exists
 */
router.put(
  "/:id",
  [
    ShippingAgentMiddleware.findShippingAgent({
      key: "shippingAgent",
      attribut: "id",
    }),
    ShippingAgentMiddleware.checkShippingAgentNameExists("shippingAgent"),
  ],
  shippingAgentController.update,
);

/**
 * @swagger
 * /shipping-agents/{id}:
 *   delete:
 *     summary: Delete shipping agent (soft delete)
 *     tags: [ShippingAgent]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Shipping agent deleted successfully
 *       404:
 *         description: Shipping agent not found
 */
router.delete(
  "/:id",
  [
    ShippingAgentMiddleware.findShippingAgent({
      key: "shippingAgent",
      attribut: "id",
    }),
  ],
  shippingAgentController.delete,
);

export { router as shippingAgentRoutes };
