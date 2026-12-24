import { Router } from "express";
import shipmentTypeController from "@/controllers/shipment-type.controller";
import { validateRequiredFields } from "@/middlewares/request";
import ShipmentTypeMiddleware from "@/middlewares/shipment-type/shipment-type.middleware";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: ShipmentType
 *   description: Shipment type management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     ShipmentType:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         name:
 *           type: string
 *           example: "Maritime"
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
 *     CreateShipmentType:
 *       type: object
 *       required:
 *         - name
 *       properties:
 *         name:
 *           type: string
 *           example: "Maritime"
 *
 *     UpdateShipmentType:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           example: "Aérien"
 */

/**
 * @swagger
 * /shipment-types:
 *   get:
 *     summary: Get all shipment types
 *     tags: [ShipmentType]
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
 *         description: Search by shipment type name
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [id, name, createdAt, updatedAt]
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
 *         description: Shipment types retrieved successfully
 */
router.get("/", shipmentTypeController.getAll);

/**
 * @swagger
 * /shipment-types/{id}:
 *   get:
 *     summary: Get shipment type by ID
 *     tags: [ShipmentType]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Shipment type retrieved successfully
 *       404:
 *         description: Shipment type not found
 */
router.get(
  "/:id",
  [
    ShipmentTypeMiddleware.findShipmentType({
      key: "shipmentType",
      attribut: "id",
    }),
  ],
  shipmentTypeController.getById,
);

/**
 * @swagger
 * /shipment-types:
 *   post:
 *     summary: Create shipment type
 *     tags: [ShipmentType]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateShipmentType'
 *     responses:
 *       200:
 *         description: Shipment type created successfully
 *       409:
 *         description: Shipment type name already exists
 */
router.post(
  "/",
  [
    validateRequiredFields(["name"]),
    ShipmentTypeMiddleware.checkShipmentTypeNameExists(),
  ],
  shipmentTypeController.create,
);

/**
 * @swagger
 * /shipment-types/{id}:
 *   put:
 *     summary: Update shipment type
 *     tags: [ShipmentType]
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
 *             $ref: '#/components/schemas/UpdateShipmentType'
 *     responses:
 *       200:
 *         description: Shipment type updated successfully
 *       404:
 *         description: Shipment type not found
 *       409:
 *         description: Shipment type name already exists
 */
router.put(
  "/:id",
  [
    ShipmentTypeMiddleware.findShipmentType({
      key: "shipmentType",
      attribut: "id",
    }),
    ShipmentTypeMiddleware.checkShipmentTypeNameExists("shipmentType"),
  ],
  shipmentTypeController.update,
);

/**
 * @swagger
 * /shipment-types/{id}:
 *   delete:
 *     summary: Delete shipment type (soft delete)
 *     tags: [ShipmentType]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Shipment type deleted successfully
 *       404:
 *         description: Shipment type not found
 */
router.delete(
  "/:id",
  [
    ShipmentTypeMiddleware.findShipmentType({
      key: "shipmentType",
      attribut: "id",
    }),
  ],
  shipmentTypeController.delete,
);

export { router as shipmentTypeRoutes };
