import { Router } from "express";
import packageTypeController from "@/controllers/package-type.controller";
import { validateRequiredFields } from "@/middlewares/request";
import PackageTypeMiddleware from "@/middlewares/package-type/package-type.middlewares";

const router = Router();

/**
 * @swagger
 * tags:
 *   - name: PackageType
 *     description: Package type management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     PackageType:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         name:
 *           type: string
 *           example: "Liquid"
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
 *     CreatePackageType:
 *       type: object
 *       required:
 *         - name
 *       properties:
 *         name:
 *           type: string
 *           example: "Battery"
 *
 *     UpdatePackageType:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           example: "Normal"
 */

/**
 * @swagger
 * /package-types:
 *   get:
 *     summary: Get all package types
 *     tags: [PackageType]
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
 *         description: Search by package type name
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
 *         description: Package types retrieved successfully
 */
router.get("/", packageTypeController.getAll);

/**
 * @swagger
 * /package-types/all:
 *   get:
 *     summary: Récupérer tous les types de colis
 *     description: Récupère la liste complète des types de colis sans pagination.
 *     tags: [PackageType]
 *     responses:
 *       200:
 *         description: Types de colis récupérés avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 code:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: Types de colis récupérés avec succès.
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         format: uuid
 *                       name:
 *                         type: string
 *                         example: Normal
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *       500:
 *         description: Erreur interne du serveur.
 */
router.get("/all", packageTypeController.getAlls);

/**
 * @swagger
 * /package-types/{id}:
 *   get:
 *     summary: Get package type by ID
 *     tags: [PackageType]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Package type retrieved successfully
 *       404:
 *         description: Package type not found
 */
router.get(
  "/:id",
  [
    PackageTypeMiddleware.findPackageType({
      key: "packageType",
      attribut: "id",
    }),
  ],
  packageTypeController.getById,
);

/**
 * @swagger
 * /package-types:
 *   post:
 *     summary: Create package type
 *     tags: [PackageType]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreatePackageType'
 *     responses:
 *       200:
 *         description: Package type created successfully
 *       409:
 *         description: Package type name already exists
 */
router.post(
  "/",
  [
    validateRequiredFields(["name"]),
    PackageTypeMiddleware.checkPackageTypeNameExists(),
  ],
  packageTypeController.create,
);

/**
 * @swagger
 * /package-types/{id}:
 *   put:
 *     summary: Update package type
 *     tags: [PackageType]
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
 *             $ref: '#/components/schemas/UpdatePackageType'
 *     responses:
 *       200:
 *         description: Package type updated successfully
 *       404:
 *         description: Package type not found
 *       409:
 *         description: Package type name already exists
 */
router.put(
  "/:id",
  [
    PackageTypeMiddleware.findPackageType({
      key: "packageType",
      attribut: "id",
    }),
    PackageTypeMiddleware.checkPackageTypeNameExists("packageType"),
  ],
  packageTypeController.update,
);

/**
 * @swagger
 * /package-types/{id}:
 *   delete:
 *     summary: Delete package type (soft delete)
 *     tags: [PackageType]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Package type deleted successfully
 *       404:
 *         description: Package type not found
 */
router.delete(
  "/:id",
  [
    PackageTypeMiddleware.findPackageType({
      key: "packageType",
      attribut: "id",
    }),
  ],
  packageTypeController.delete,
);

export { router as packageTypeRoutes };
