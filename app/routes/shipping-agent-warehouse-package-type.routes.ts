import shippingAgentWarehousePackageTypeController from "@/controllers/shipping-agent-warehouse-package-type.controller";
import shippingAgentWarehouseMiddleware from "@/middlewares/shipping-agent-warehouse/shipping-agent-warehouse.middleware";
import { Router } from "express";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: ShippingAgentWarehousePackageTypes
 *   description: Gestion des types de colis des entrepôts des transitaires
 */

/**
 * @swagger
 * /shipping-agents/warehouses/{id}/package-types:
 *   get:
 *     summary: Get all package types of a warehouse
 *     tags:
 *       - ShippingAgent
 *       - ShippingAgentWarehouse
 *       - ShippingAgentWarehousePackageTypes
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Warehouse ID
 *     responses:
 *       200:
 *         description: Package types retrieved successfully
 *       404:
 *         description: Warehouse not found
 */
router.get(
  "/:id/package-types",
  shippingAgentWarehouseMiddleware.findShippingAgentWarehouse({
    key: "shippingAgentWarehouse",
    attribut: "id",
  }),
  shippingAgentWarehousePackageTypeController.getPackageTypes,
);

/**
 * @swagger
 * /shipping-agents/warehouses/{id}/package-types:
 *   post:
 *     summary: Add multiple package types to a warehouse
 *     tags:
 *       - ShippingAgent
 *       - ShippingAgentWarehouse
 *       - ShippingAgentWarehousePackageTypes
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Warehouse ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - packageTypes
 *             properties:
 *               packageTypes:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - packageTypeId
 *                   properties:
 *                     packageTypeId:
 *                       type: string
 *                       format: uuid
 *           example:
 *             packageTypes:
 *               - packageTypeId: "uuid-1"
 *               - packageTypeId: "uuid-2"
 *     responses:
 *       201:
 *         description: Package types added successfully
 *       400:
 *         description: Invalid package type data
 *       404:
 *         description: Warehouse not found
 */
router.post(
  "/:id/package-types",
  shippingAgentWarehouseMiddleware.findShippingAgentWarehouse({
    key: "shippingAgentWarehouse",
    attribut: "id",
  }),
  shippingAgentWarehousePackageTypeController.addPackageTypes,
);

/**
 * @swagger
 * /shipping-agents/warehouses/{id}/package-types:
 *   delete:
 *     summary: Delete multiple package types from a warehouse
 *     tags:
 *       - ShippingAgent
 *       - ShippingAgentWarehouse
 *       - ShippingAgentWarehousePackageTypes
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Warehouse ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - packageTypeIds
 *             properties:
 *               packageTypeIds:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: uuid
 *           example:
 *             packageTypeIds:
 *               - "uuid-1"
 *               - "uuid-2"
 *     responses:
 *       200:
 *         description: Package types deleted successfully
 *       404:
 *         description: Warehouse not found
 */
router.delete(
  "/:id/package-types",
  shippingAgentWarehouseMiddleware.findShippingAgentWarehouse({
    key: "shippingAgentWarehouse",
    attribut: "id",
  }),
  shippingAgentWarehousePackageTypeController.deletePackageTypes,
);

export { router as shippingAgentWarehousePackageTypeRoutes };
