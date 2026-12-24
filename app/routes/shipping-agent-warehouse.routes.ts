import { Router } from "express";
import shippingAgentWarehouseController from "@/controllers/shipping-agent-warehouse.controller";
import { validateRequiredFields } from "@/middlewares/request";
import ShippingAgentWarehouseMiddleware from "@/middlewares/shipping-agent-warehouse/shipping-agent-warehouse.middleware";
import ShippingAgent from "@/models/shipping-agent.model";
import ShippingAgentMiddlewares from "@/middlewares/shipping-agent/shipping-agent.middlewares";
import ShipmentTypeMiddleware from "@/middlewares/shipment-type/shipment-type.middleware";

const router = Router();

/**
 * @swagger
 * tags:
 *   - name: ShippingAgentWarehouse
 *     description: Shipping agent warehouse management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     ShippingAgentWarehouse:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         address:
 *           type: string
 *           example: "Nanhai District, Foshan, Guangdong, China"
 *         shippingAgentId:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440001"
 *         shipmentTypeId:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440002"
 *         isExpress:
 *           type: boolean
 *           example: false
 *         price:
 *           type: integer
 *           example: 380
 *         currencyCode:
 *           type: string
 *           example: "USD"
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
 *     CreateShippingAgentWarehouse:
 *       type: object
 *       required:
 *         - address
 *         - shippingAgentId
 *         - shipmentTypeId
 *         - price
 *         - currencyCode
 *       properties:
 *         address:
 *           type: string
 *           example: "Nanhai District, Foshan, Guangdong, China"
 *         shippingAgentId:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440001"
 *         shipmentTypeId:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440002"
 *         isExpress:
 *           type: boolean
 *           default: false
 *           example: false
 *         price:
 *           type: integer
 *           minimum: 0
 *           example: 380
 *         currencyCode:
 *           type: string
 *           example: "USD"
 *
 *     UpdateShippingAgentWarehouse:
 *       type: object
 *       properties:
 *         address:
 *           type: string
 *           example: "Lishui, Nanhai, Foshan, Guangdong, China"
 *         shippingAgentId:
 *           type: string
 *           format: uuid
 *         shipmentTypeId:
 *           type: string
 *           format: uuid
 *         isExpress:
 *           type: boolean
 *           example: true
 *         price:
 *           type: integer
 *           minimum: 0
 *           example: 400
 *         currencyCode:
 *           type: string
 *           example: "USD"
 */

/**
 * @swagger
 * /shipping-agents/warehouses:
 *   get:
 *     summary: Get all shipping agent warehouses
 *     tags: [ShippingAgentWarehouse]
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
 *         description: Search by warehouse address
 *       - in: query
 *         name: shippingAgentId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by shipping agent ID
 *       - in: query
 *         name: shipmentTypeId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by shipment type ID
 *       - in: query
 *         name: isExpress
 *         schema:
 *           type: boolean
 *         description: Filter by express shipping availability
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [id, address, price, isExpress, createdAt, updatedAt]
 *           default: createdAt
 *         description: Sort field
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [ASC, DESC]
 *           default: DESC
 *         description: Sort order
 *     responses:
 *       200:
 *         description: Shipping agent warehouses retrieved successfully
 */
router.get("/", shippingAgentWarehouseController.getAll);

/**
 * @swagger
 * /shipping-agents/warehouses/{id}:
 *   get:
 *     summary: Get shipping agent warehouse by ID
 *     tags: [ShippingAgentWarehouse]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Shipping agent warehouse retrieved successfully
 *       404:
 *         description: Shipping agent warehouse not found
 */
router.get(
  "/:id",
  [
    ShippingAgentWarehouseMiddleware.findShippingAgentWarehouse({
      key: "warehouse",
      attribut: "id",
    }),
  ],
  shippingAgentWarehouseController.getById,
);

/**
 * @swagger
 * /shipping-agents/warehouses:
 *   post:
 *     summary: Create shipping agent warehouse
 *     tags: [ShippingAgentWarehouse]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateShippingAgentWarehouse'
 *     responses:
 *       200:
 *         description: Shipping agent warehouse created successfully
 *       404:
 *         description: Shipping agent or shipment type not found
 *       409:
 *         description: Warehouse address already exists
 */
router.post(
  "/",
  [
    validateRequiredFields([
      "address",
      "shippingAgentId",
      "shipmentTypeId",
      "price",
      "currencyCode",
    ]),
    ShippingAgentWarehouseMiddleware.checkAddressExists(),
    ShippingAgentMiddlewares.findShippingAgent({
      key: "shippingAgent",
      attribut: "shippingAgentId",
      dataType: "body",
    }),
    ShipmentTypeMiddleware.findShipmentType({
      key: "shipmentType",
      attribut: "shipmentTypeId",
      dataType: "body",
    }),
    ShippingAgentWarehouseMiddleware.validatePrice,
  ],
  shippingAgentWarehouseController.create,
);

/**
 * @swagger
 * /shipping-agents/warehouses/{id}:
 *   put:
 *     summary: Update shipping agent warehouse
 *     tags: [ShippingAgentWarehouse]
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
 *             $ref: '#/components/schemas/UpdateShippingAgentWarehouse'
 *     responses:
 *       200:
 *         description: Shipping agent warehouse updated successfully
 *       404:
 *         description: Shipping agent warehouse, shipping agent or shipment type not found
 *       409:
 *         description: Warehouse address already exists
 */
router.put(
  "/:id",
  [
    ShippingAgentWarehouseMiddleware.findShippingAgentWarehouse({
      key: "warehouse",
      attribut: "id",
    }),
    ShippingAgentWarehouseMiddleware.checkAddressExists("warehouse"),
    ShippingAgentMiddlewares.findShippingAgent({
      key: "shippingAgent",
      attribut: "shippingAgentId",
      dataType: "body",
    }),
    ShipmentTypeMiddleware.findShipmentType({
      key: "shipmentType",
      attribut: "shipmentTypeId",
      dataType: "body",
    }),
    ShippingAgentWarehouseMiddleware.validatePrice,
  ],
  shippingAgentWarehouseController.update,
);

/**
 * @swagger
 * /shipping-agents/warehouses/{id}:
 *   delete:
 *     summary: Delete shipping agent warehouse (soft delete)
 *     tags: [ShippingAgentWarehouse]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Shipping agent warehouse deleted successfully
 *       404:
 *         description: Shipping agent warehouse not found
 */
router.delete(
  "/:id",
  [
    ShippingAgentWarehouseMiddleware.findShippingAgentWarehouse({
      key: "warehouse",
      attribut: "id",
    }),
  ],
  shippingAgentWarehouseController.delete,
);

export { router as shippingAgentWarehouseRoutes };
