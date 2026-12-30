
import { Router } from "express";
import productCategoryController from "@/controllers/product-category.controller";
import { validateRequiredFields } from "@/middlewares/request";
import ProductCategoryMiddleware from "@/middlewares/product-category/product-category.middlewares";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: ProductCategory
 *   description: Product category management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     ProductCategory:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         name:
 *           type: string
 *           example: "Electronics"
 *         description:
 *           type: string
 *           nullable: true
 *           example: "Electronic devices and accessories"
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
 *     CreateProductCategory:
 *       type: object
 *       required:
 *         - name
 *       properties:
 *         name:
 *           type: string
 *           example: "Electronics"
 *         description:
 *           type: string
 *           nullable: true
 *           example: "Electronic devices and accessories"
 *
 *     UpdateProductCategory:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           example: "Computer Accessories"
 *         description:
 *           type: string
 *           nullable: true
 *           example: "Computer peripherals and accessories"
 */

/**
 * @swagger
 * /product-categories:
 *   get:
 *     summary: Get all product categories
 *     tags: [ProductCategory]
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
 *         description: Search by product category name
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
 *         description: Product categories retrieved successfully
 */
router.get("/", productCategoryController.getAll);

/**
 * @swagger
 * /product-categories/all:
 *   get:
 *     summary: Get all product categories without pagination
 *     description: Retrieves the complete list of product categories.
 *     tags: [ProductCategory]
 *     responses:
 *       200:
 *         description: Product categories retrieved successfully
 *       500:
 *         description: Internal server error
 */
router.get("/all", productCategoryController.getAlls);

/**
 * @swagger
 * /product-categories/{id}:
 *   get:
 *     summary: Get product category by ID
 *     tags: [ProductCategory]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Product category retrieved successfully
 *       404:
 *         description: Product category not found
 */
router.get(
  "/:id",
  [
    ProductCategoryMiddleware.findProductCategory({
      key: "productCategory",
      attribut: "id",
    }),
  ],
  productCategoryController.getById,
);

/**
 * @swagger
 * /product-categories:
 *   post:
 *     summary: Create product category
 *     tags: [ProductCategory]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateProductCategory'
 *     responses:
 *       200:
 *         description: Product category created successfully
 *       409:
 *         description: Product category name already exists
 */
router.post(
  "/",
  [
    validateRequiredFields(["name"]),
    ProductCategoryMiddleware.checkProductCategoryNameExists(),
  ],
  productCategoryController.create,
);

/**
 * @swagger
 * /product-categories/{id}:
 *   put:
 *     summary: Update product category
 *     tags: [ProductCategory]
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
 *             $ref: '#/components/schemas/UpdateProductCategory'
 *     responses:
 *       200:
 *         description: Product category updated successfully
 *       404:
 *         description: Product category not found
 *       409:
 *         description: Product category name already exists
 */
router.put(
  "/:id",
  [
    ProductCategoryMiddleware.findProductCategory({
      key: "productCategory",
      attribut: "id",
    }),
    ProductCategoryMiddleware.checkProductCategoryNameExists(
      "productCategory",
    ),
  ],
  productCategoryController.update,
);

/**
 * @swagger
 * /product-categories/{id}:
 *   delete:
 *     summary: Delete product category (soft delete)
 *     tags: [ProductCategory]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Product category deleted successfully
 *       404:
 *         description: Product category not found
 */
router.delete(
  "/:id",
  [
    ProductCategoryMiddleware.findProductCategory({
      key: "productCategory",
      attribut: "id",
    }),
  ],
  productCategoryController.delete,
);

export { router as productCategoryRoutes };
