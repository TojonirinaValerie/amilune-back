import { Router } from "express";
import productController from "@/controllers/product.controller";
import { validateRequiredFields } from "@/middlewares/request";
import ProductMiddleware from "@/middlewares/product/product.middlewares";
import ProductCategoryMiddleware from "@/middlewares/product-category/product-category.middlewares";
import productVariantController from "@/controllers/product-variant.controller";
import ProductVariantMiddleware from "@/middlewares/product-variant/product-variant.middleware";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Product
 *   description: Product management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         name:
 *           type: string
 *           example: "iPhone 16 Pro Max"
 *         categoryId:
 *           type: string
 *           format: uuid
 *         defaultWeight:
 *           type: number
 *           nullable: true
 *           example: 0.5
 *         defaultLength:
 *           type: number
 *           nullable: true
 *           example: 16.5
 *         defaultWidth:
 *           type: number
 *           nullable: true
 *           example: 8.0
 *         defaultHeight:
 *           type: number
 *           nullable: true
 *           example: 1.2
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
 *     CreateProduct:
 *       type: object
 *       required:
 *         - name
 *         - categoryId
 *       properties:
 *         name:
 *           type: string
 *           example: "iPhone 16 Pro Max"
 *         categoryId:
 *           type: string
 *           format: uuid
 *         defaultWeight:
 *           type: number
 *           nullable: true
 *           example: 0.5
 *         defaultLength:
 *           type: number
 *           nullable: true
 *           example: 16.5
 *         defaultWidth:
 *           type: number
 *           nullable: true
 *           example: 8.0
 *         defaultHeight:
 *           type: number
 *           nullable: true
 *           example: 1.2
 *
 *     UpdateProduct:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           example: "iPhone 16 Pro"
 *         categoryId:
 *           type: string
 *           format: uuid
 *         defaultWeight:
 *           type: number
 *           nullable: true
 *           example: 0.45
 *         defaultLength:
 *           type: number
 *           nullable: true
 *           example: 16.0
 *         defaultWidth:
 *           type: number
 *           nullable: true
 *           example: 7.8
 *         defaultHeight:
 *           type: number
 *           nullable: true
 *           example: 1.1
 */

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Get all products
 *     description: Get products with pagination, search and category filter.
 *     tags: [Product]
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
 *         description: Search by product name
 *       - in: query
 *         name: categoryId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by category ID
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [id, name, categoryId, defaultWeight, defaultLength, defaultWidth, defaultHeight, createdAt, updatedAt]
 *           default: createdAt
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [ASC, DESC]
 *           default: DESC
 *     responses:
 *       200:
 *         description: Products retrieved successfully
 */
router.get("/", productController.getAll);

/**
 * @swagger
 * /products/all:
 *   get:
 *     summary: Get all products without pagination
 *     tags: [Product]
 *     parameters:
 *       - in: query
 *         name: categoryId
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Filter by category ID
 *     responses:
 *       200:
 *         description: Products retrieved successfully
 */
router.get("/all", productController.getAlls);

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Get product by ID
 *     tags: [Product]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Product retrieved successfully
 *       404:
 *         description: Product not found
 */
router.get(
  "/:id",
  [
    ProductMiddleware.findProduct({
      key: "product",
      attribut: "id",
    }),
  ],
  productController.getById,
);

/**
 * @swagger
 * /products:
 *   post:
 *     summary: Create product
 *     tags: [Product]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateProduct'
 *     responses:
 *       200:
 *         description: Product created successfully
 *       400:
 *         description: Invalid product data
 *       404:
 *         description: Category not found
 */
router.post(
  "/",
  [
    validateRequiredFields(["name", "categoryId"]),
    ProductMiddleware.validateProductDimensions,
    ProductCategoryMiddleware.findProductCategory({
      key: "productCategory",
      attribut: "categoryId",
      dataType: "body",
    }),
  ],
  productController.create,
);

/**
 * @swagger
 * /products/{id}:
 *   put:
 *     summary: Update product
 *     tags: [Product]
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
 *             $ref: '#/components/schemas/UpdateProduct'
 *     responses:
 *       200:
 *         description: Product updated successfully
 *       400:
 *         description: Invalid product data
 *       404:
 *         description: Product or category not found
 */
router.put(
  "/:id",
  [
    ProductMiddleware.findProduct({
      key: "product",
      attribut: "id",
    }),
    ProductMiddleware.validateProductDimensions,
    ProductCategoryMiddleware.findProductCategory({
      key: "productCategory",
      attribut: "categoryId",
      dataType: "body",
    }),
  ],
  productController.update,
);

/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     summary: Delete product (soft delete)
 *     tags: [Product]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Product deleted successfully
 *       404:
 *         description: Product not found
 */
router.delete(
  "/:id",
  [
    ProductMiddleware.findProduct({
      key: "product",
      attribut: "id",
    }),
  ],
  productController.delete,
);

/**
 * @swagger
 * /products/{id}/variants:
 *   get:
 *     summary: Get all variants of a product with pagination
 *     tags: [Product Variants]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Product ID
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
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           default: createdAt
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [ASC, DESC]
 *           default: DESC
 *     responses:
 *       200:
 *         description: Product variants retrieved successfully
 *       404:
 *         description: Product not found
 */
router.get(
  "/:id/variants",
  ProductMiddleware.findProduct({
    key: "product",
    dataType: "params",
    attribut: "id",
  }),
  productVariantController.getAll,
);

/**
 * @swagger
 * /products/{id}/variants/all:
 *   get:
 *     summary: Get all variants of a product with pagination
 *     tags: [Product Variants]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Product ID
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product variants retrieved successfully
 *       404:
 *         description: Product not found
 */
router.get(
  "/:id/variants/all",
  ProductMiddleware.findProduct({
    key: "product",
    dataType: "params",
    attribut: "id",
  }),
  productVariantController.getAlls,
);

/**
 * @swagger
 * /products/{id}/variants:
 *   post:
 *     summary: Create a variant for a product
 *     tags: [Product Variants]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Product ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateProductVariant'
 *     responses:
 *       201:
 *         description: Product variant created successfully
 *       400:
 *         description: Invalid request data
 *       404:
 *         description: Product not found
 *       409:
 *         description: Variant name already exists
 */
router.post(
  "/:id/variants",
  ProductMiddleware.findProduct({
    key: "product",
    dataType: "params",
    attribut: "id",
  }),
  validateRequiredFields(["name", "price", "currency"]),
  ProductVariantMiddleware.checkNameExists(),
  ProductVariantMiddleware.validatePrice,
  ProductVariantMiddleware.validateMeasurements,
  ProductVariantMiddleware.validateIsDefault,
  ProductVariantMiddleware.validateCurrency,
  productVariantController.create,
);

/**
 * @swagger
 * /products/{id}/variants/{variantId}:
 *   put:
 *     summary: Update a product variant
 *     tags: [Product Variants]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Product ID
 *       - in: path
 *         name: variantId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Variant ID
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateProductVariant'
 *     responses:
 *       200:
 *         description: Product variant updated successfully
 *       400:
 *         description: Invalid request data
 *       404:
 *         description: Product or variant not found
 *       409:
 *         description: Variant name already exists
 */
router.put(
  "/:variantId",
  ProductMiddleware.findProduct({
    key: "product",
    dataType: "params",
    attribut: "id",
  }),
  ProductVariantMiddleware.findProductVariant({
    key: "productVariant",
    dataType: "params",
    attribut: "variantId",
  }),
  ProductVariantMiddleware.checkNameExists("productVariant"),
  ProductVariantMiddleware.validatePrice,
  ProductVariantMiddleware.validateMeasurements,
  ProductVariantMiddleware.validateIsDefault,
  ProductVariantMiddleware.validateCurrency,
  productVariantController.update,
);

export { router as productRoutes };
