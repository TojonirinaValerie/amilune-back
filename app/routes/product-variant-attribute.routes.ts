import { Router } from "express";

import productVariantAttributeController from "@/controllers/product-variant-attribute.controller";
import ProductVariantAttributeMiddleware from "@/middlewares/product-variant-attribute/product-variant-attribute.middleware";
import productVariantMiddleware from "@/middlewares/product-variant/product-variant.middleware";

const router = Router();

/**
 * @swagger
 * tags:
 *   - name: Product Variants Attribute
 *     description: Product variant attribute management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     ProductVariantAttribute:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *         productVariantId:
 *           type: string
 *           format: uuid
 *         productAttributeId:
 *           type: string
 *           format: uuid
 *         value:
 *           type: string
 *           example: Noir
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
 *     CreateProductVariantAttribute:
 *       type: object
 *       required:
 *         - productAttributeId
 *         - value
 *       properties:
 *         productAttributeId:
 *           type: string
 *           format: uuid
 *         value:
 *           type: string
 *           example: Noir
 *
 *     UpdateProductVariantAttribute:
 *       type: object
 *       properties:
 *         productAttributeId:
 *           type: string
 *           format: uuid
 *         value:
 *           type: string
 *           example: Blanc
 */

/**
 * @swagger
 * /products-variants-attributes/{attributeId}:
 *   get:
 *     summary: Get product variant attribute by ID
 *     tags: [Product Variants Attribute]
 *     parameters:
 *       - in: path
 *         name: attributeId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Product variant attribute retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProductVariantAttribute'
 *       404:
 *         description: Product variant attribute not found
 */
router.get(
  "/:attributeId",
  [
    ProductVariantAttributeMiddleware.findProductVariantAttribute({
      key: "attribute",
      attribut: "attributeId",
    }),
  ],
  productVariantAttributeController.getById,
);

/**
 * @swagger
 * /products-variants-attributes/{attributeId}:
 *   delete:
 *     summary: Soft delete product variant attribute
 *     tags: [Product Variants Attribute]
 *     parameters:
 *       - in: path
 *         name: attributeId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Product variant attribute deleted successfully
 *       404:
 *         description: Product variant attribute not found
 */
router.delete(
  "/:attributeId",
  [
    ProductVariantAttributeMiddleware.findProductVariantAttribute({
      key: "attribute",
      attribut: "attributeId",
    }),
  ],
  productVariantAttributeController.softDelete,
);

/**
 * @swagger
 * /products-variants-attributes/{attributeId}/permanent:
 *   delete:
 *     summary: Permanently delete product variant attribute
 *     tags: [Product Variants Attribute]
 *     parameters:
 *       - in: path
 *         name: attributeId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Product variant attribute permanently deleted successfully
 *       404:
 *         description: Product variant attribute not found
 */
router.delete(
  "/:attributeId/permanent",
  [
    ProductVariantAttributeMiddleware.findProductVariantAttribute({
      key: "attribute",
      attribut: "attributeId",
    }),
  ],
  productVariantAttributeController.delete,
);

export { router as productVariantAttributeRoutes };
