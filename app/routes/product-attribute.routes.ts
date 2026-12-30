import { Router } from "express";
import productAttributeController from "@/controllers/product-attribute.controller";
import { validateRequiredFields } from "@/middlewares/request";
import ProductAttributeMiddleware from "@/middlewares/product-attribute/product-attribute.middleware";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Product Attribute
 *   description: Product attribute management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     ProductAttribute:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         name:
 *           type: string
 *           example: "Color"
 *         description:
 *           type: string
 *           nullable: true
 *           example: "Product color"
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
 *     CreateProductAttribute:
 *       type: object
 *       required:
 *         - name
 *       properties:
 *         name:
 *           type: string
 *           example: "Color"
 *         description:
 *           type: string
 *           nullable: true
 *           example: "Product color"
 *
 *     UpdateProductAttribute:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           example: "Material"
 *         description:
 *           type: string
 *           nullable: true
 *           example: "Product material type"
 */

/**
 * @swagger
 * /product-attributes:
 *   get:
 *     summary: Get all product attributes
 *     tags: [Product Attribute]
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
 *         description: Search by product attribute name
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
 *         description: Product attributes retrieved successfully
 */
router.get("/", productAttributeController.getAll);

/**
 * @swagger
 * /product-attributes/all:
 *   get:
 *     summary: Get all product attributes without pagination
 *     description: Retrieves the complete list of product attributes.
 *     tags: [Product Attribute]
 *     responses:
 *       200:
 *         description: Product attributes retrieved successfully
 *       500:
 *         description: Internal server error
 */
router.get("/all", productAttributeController.getAlls);

/**
 * @swagger
 * /product-attributes/{id}:
 *   get:
 *     summary: Get product attribute by ID
 *     tags: [Product Attribute]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Product attribute retrieved successfully
 *       404:
 *         description: Product attribute not found
 */
router.get(
  "/:id",
  [
    ProductAttributeMiddleware.findProductAttribute({
      key: "productAttribute",
      attribut: "id",
    }),
  ],
  productAttributeController.getById,
);

/**
 * @swagger
 * /product-attributes:
 *   post:
 *     summary: Create product attribute
 *     tags: [Product Attribute]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateProductAttribute'
 *     responses:
 *       200:
 *         description: Product attribute created successfully
 *       409:
 *         description: Product attribute name already exists
 */
router.post(
  "/",
  [
    validateRequiredFields(["name"]),
    ProductAttributeMiddleware.checkProductAttributeNameExists(),
  ],
  productAttributeController.create,
);

/**
 * @swagger
 * /product-attributes/{id}:
 *   put:
 *     summary: Update product attribute
 *     tags: [Product Attribute]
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
 *             $ref: '#/components/schemas/UpdateProductAttribute'
 *     responses:
 *       200:
 *         description: Product attribute updated successfully
 *       404:
 *         description: Product attribute not found
 *       409:
 *         description: Product attribute name already exists
 */
router.put(
  "/:id",
  [
    ProductAttributeMiddleware.findProductAttribute({
      key: "productAttribute",
      attribut: "id",
    }),
    ProductAttributeMiddleware.checkProductAttributeNameExists(
      "productAttribute",
    ),
  ],
  productAttributeController.update,
);

/**
 * @swagger
 * /product-attributes/{id}:
 *   delete:
 *     summary: Delete product attribute (soft delete)
 *     tags: [Product Attribute]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Product attribute deleted successfully
 *       404:
 *         description: Product attribute not found
 */
router.delete(
  "/:id",
  [
    ProductAttributeMiddleware.findProductAttribute({
      key: "productAttribute",
      attribut: "id",
    }),
  ],
  productAttributeController.delete,
);

export { router as productAttributeRoutes };
