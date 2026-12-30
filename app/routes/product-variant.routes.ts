import { Router } from "express";

import productVariantController from "@/controllers/product-variant.controller";
import ProductVariantMiddleware from "@/middlewares/product-variant/product-variant.middleware";
import { validateRequiredFields } from "@/middlewares/request";
import ProductMiddleware from "@/middlewares/product/product.middlewares";
import productVariantMiddleware from "@/middlewares/product-variant/product-variant.middleware";
import productVariantAttributeController from "@/controllers/product-variant-attribute.controller";
import ProductVariantAttributeMiddleware from "@/middlewares/product-variant-attribute/product-variant-attribute.middleware";
import ProductAttributeMiddleware from "@/middlewares/product-attribute/product-attribute.middleware";

const router = Router({ mergeParams: true });

/**
 * @swagger
 * components:
 *   schemas:
 *     ProductVariant:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *         productId:
 *           type: string
 *           format: uuid
 *         name:
 *           type: string
 *           example: "128 Go"
 *         price:
 *           type: number
 *           example: 3000
 *         currency:
 *           type: string
 *           example: "CNY"
 *         weight:
 *           type: number
 *           nullable: true
 *           example: 0.5
 *         length:
 *           type: number
 *           nullable: true
 *           example: 15
 *         width:
 *           type: number
 *           nullable: true
 *           example: 10
 *         height:
 *           type: number
 *           nullable: true
 *           example: 5
 *         isDefault:
 *           type: boolean
 *           example: true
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
 *     CreateProductVariant:
 *       type: object
 *       required:
 *         - name
 *         - price
 *         - currency
 *       properties:
 *         name:
 *           type: string
 *           example: "128 Go"
 *         price:
 *           type: number
 *           exclusiveMinimum: 0
 *           example: 3000
 *         currency:
 *           type: string
 *           example: "CNY"
 *         weight:
 *           type: number
 *           nullable: true
 *           example: 0.5
 *         length:
 *           type: number
 *           nullable: true
 *           example: 15
 *         width:
 *           type: number
 *           nullable: true
 *           example: 10
 *         height:
 *           type: number
 *           nullable: true
 *           example: 5
 *         isDefault:
 *           type: boolean
 *           example: false
 *
 *     UpdateProductVariant:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           example: "256 Go"
 *         price:
 *           type: number
 *           exclusiveMinimum: 0
 *           example: 3500
 *         currency:
 *           type: string
 *           example: "CNY"
 *         weight:
 *           type: number
 *           nullable: true
 *           example: 0.6
 *         length:
 *           type: number
 *           nullable: true
 *           example: 16
 *         width:
 *           type: number
 *           nullable: true
 *           example: 11
 *         height:
 *           type: number
 *           nullable: true
 *           example: 5
 *         isDefault:
 *           type: boolean
 *           example: true
 */

/**
 * @swagger
 * tags:
 *   name: Product Variants
 *   description: Product variant management
 */

/**
 * @swagger
 * /products-variants/{variantId}:
 *   get:
 *     summary: Get a product variant by ID
 *     tags: [Product Variants]
 *     parameters:
 *       - in: path
 *         name: variantId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Variant ID
 *     responses:
 *       200:
 *         description: Product variant retrieved successfully
 *       404:
 *         description: Product or variant not found
 */
router.get(
  "/:variantId",
  ProductVariantMiddleware.findProductVariant({
    key: "productVariant",
    dataType: "params",
    attribut: "variantId",
  }),
  productVariantController.getById,
);

/**
 * @swagger
 * /products-variants/{variantId}:
 *   delete:
 *     summary: Soft delete a product variant
 *     tags: [Product Variants]
 *     parameters:
 *       - in: path
 *         name: variantId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Variant ID
 *     responses:
 *       200:
 *         description: Product variant deleted successfully
 *       404:
 *         description: Product or variant not found
 */
router.delete(
  "/:variantId",
  ProductVariantMiddleware.findProductVariant({
    key: "productVariant",
    dataType: "params",
    attribut: "variantId",
  }),
  productVariantController.delete,
);

/**
 * @swagger
 * /products-variants/{variantId}/permanent:
 *   delete:
 *     summary: Permanently delete a product variant
 *     tags: [Product Variants]
 *     parameters:
 *       - in: path
 *         name: variantId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Variant ID
 *     responses:
 *       200:
 *         description: Product variant permanently deleted
 *       404:
 *         description: Product or variant not found
 */
router.delete(
  "/:variantId/permanent",
  ProductVariantMiddleware.findProductVariant({
    key: "productVariant",
    dataType: "params",
    attribut: "variantId",
  }),
  productVariantController.permanentDelete,
);

/**
 * @swagger
 * /products-variants/{variantId}/attributes:
 *   get:
 *     summary: Get all product variant attributes with pagination
 *     tags: [Product Variants Attribute]
 *     parameters:
 *       - in: path
 *         name: variantId
 *         required: true
 *         description: Product variant ID
 *         schema:
 *           type: string
 *           format: uuid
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
 *         description: Search by product attribute name or value
 *         schema:
 *           type: string
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [id, productAttributeId, value, createdAt, updatedAt]
 *           default: createdAt
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [ASC, DESC]
 *           default: ASC
 *     responses:
 *       200:
 *         description: Product variant attributes retrieved successfully
 *       404:
 *         description: Product variant not found
 */
router.get(
  "/",
  productVariantMiddleware.findProductVariant({
    key: "productVariant",
    attribut: "variantId",
  }),
  productVariantAttributeController.getAll,
);

/**
 * @swagger
 * /products-variants/{variantId}/attributes/all:
 *   get:
 *     summary: Get all product variant attributes without pagination
 *     tags: [Product Variants Attribute]
 *     parameters:
 *       - in: path
 *         name: variantId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: query
 *         name: search
 *         description: Search by product attribute name or value
 *         schema:
 *           type: string
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [id, productAttributeId, value, createdAt, updatedAt]
 *           default: createdAt
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [ASC, DESC]
 *           default: ASC
 *     responses:
 *       200:
 *         description: Product variant attributes retrieved successfully
 *       404:
 *         description: Product variant not found
 */
router.get(
  "/all",
  productVariantMiddleware.findProductVariant({
    key: "productVariant",
    attribut: "variantId",
  }),
  productVariantAttributeController.getAlls,
);

/**
 * @swagger
 * /products-variants/{variantId}/attributes:
 *   post:
 *     summary: Create product variant attribute
 *     tags: [Product Variants Attribute]
 *     parameters:
 *       - in: path
 *         name: variantId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateProductVariantAttribute'
 *     responses:
 *       201:
 *         description: Product variant attribute created successfully
 *       400:
 *         description: Invalid request data
 *       404:
 *         description: Product variant or product attribute not found
 *       409:
 *         description: Product attribute already exists for this variant
 */
router.post(
  "/:variantId/attributes",
  [
    validateRequiredFields(["productAttributeId", "value"]),
    productVariantMiddleware.findProductVariant({
      key: "productVariant",
      attribut: "variantId",
    }),
    ProductAttributeMiddleware.findProductAttribute({
      key: "productAttribute",
      attribut: "productAttributeId",
      dataType: "body",
    }),
    ProductVariantAttributeMiddleware.checkAttributeExists(),
    ProductVariantAttributeMiddleware.validateValue,
  ],
  productVariantAttributeController.create,
);

/**
 * @swagger
 * /products-variants/{variantId}/attributes/{attributeId}:
 *   put:
 *     summary: Update product variant attribute
 *     tags: [Product Variants Attribute]
 *     parameters:
 *       - in: path
 *         name: variantId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: path
 *         name: attributeId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateProductVariantAttribute'
 *     responses:
 *       200:
 *         description: Product variant attribute updated successfully
 *       400:
 *         description: Invalid request data
 *       404:
 *         description: Product variant or attribute not found
 *       409:
 *         description: Product attribute already exists for this variant
 */
router.put(
  "/:variantId/attributes/:attributeId",
  [
    productVariantMiddleware.findProductVariant({
      key: "productVariant",
      attribut: "variantId",
    }),
    ProductVariantAttributeMiddleware.findProductVariantAttribute({
      key: "attribute",
      attribut: "attributeId",
    }),
    ProductAttributeMiddleware.findProductAttribute({
      key: "productAttribute",
      attribut: "productAttributeId",
      dataType: "body",
    }),
    ProductVariantAttributeMiddleware.checkAttributeExists("attribute"),
    ProductVariantAttributeMiddleware.validateValue,
  ],
  productVariantAttributeController.update,
);

export { router as productVariantRoutes };
