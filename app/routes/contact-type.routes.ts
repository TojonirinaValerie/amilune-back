import { Router } from "express";
import contactTypeController from "@/controllers/contact-type.controller";
import { validateRequiredFields } from "@/middlewares/request";
import ContactTypeMiddleware from "@/middlewares/contact-type/contact-type.middlewares";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: ContactType
 *   description: Contact type management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     ContactType:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         name:
 *           type: string
 *           example: "Facebook"
 *         type:
 *           type: string
 *           example: "EMAIL"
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
 *     CreateContactType:
 *       type: object
 *       required:
 *         - name
 *         - type
 *       properties:
 *         name:
 *           type: string
 *           example: "Facebook"
 *         type:
 *           type: string
 *           example: "TEXT"
 *
 *     UpdateContactType:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           example: "WhatsApp"
 *         type:
 *           type: string
 *           example: "PHONE"
 */

/**
 * @swagger
 * /contact-types:
 *   get:
 *     summary: Get all contact types
 *     tags: [ContactType]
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
 *         description: Search by contact type name
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [id, name, type, createdAt, updatedAt]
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
 *         description: Contact types retrieved successfully
 */
router.get("/", contactTypeController.getAll);

/**
 * @swagger
 * /contact-types/all:
 *   get:
 *     summary: Récupérer tous les types de contact
 *     description: Récupère la liste complète des types de contact sans pagination.
 *     tags: [ContactType]
 *     responses:
 *       200:
 *         description: Types de contact récupérés avec succès.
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
 *                   example: Types de contact récupérés avec succès.
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         format: uuid
 *                       type:
 *                         type: string
 *                         enum:
 *                           - PHONE
 *                           - EMAIL
 *                           - URL
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *       500:
 *         description: Erreur interne du serveur.
 */
router.get("/all", contactTypeController.getAlls);

/**
 * @swagger
 * /contact-types/{id}:
 *   get:
 *     summary: Get contact type by ID
 *     tags: [ContactType]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Contact type retrieved successfully
 *       404:
 *         description: Contact type not found
 */
router.get(
  "/:id",
  [
    ContactTypeMiddleware.findContactType({
      key: "contactType",
      attribut: "id",
    }),
  ],
  contactTypeController.getById,
);

/**
 * @swagger
 * /contact-types:
 *   post:
 *     summary: Create contact type
 *     tags: [ContactType]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateContactType'
 *     responses:
 *       200:
 *         description: Contact type created successfully
 *       409:
 *         description: Contact type name already exists
 */
router.post(
  "/",
  [
    validateRequiredFields(["name", "type"]),
    ContactTypeMiddleware.validateContactTypeType,
    ContactTypeMiddleware.checkContactTypeNameExists(),
  ],
  contactTypeController.create,
);

/**
 * @swagger
 * /contact-types/{id}:
 *   put:
 *     summary: Update contact type
 *     tags: [ContactType]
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
 *             $ref: '#/components/schemas/UpdateContactType'
 *     responses:
 *       200:
 *         description: Contact type updated successfully
 *       404:
 *         description: Contact type not found
 *       409:
 *         description: Contact type name already exists
 */
router.put(
  "/:id",
  [
    ContactTypeMiddleware.findContactType({
      key: "contactType",
      attribut: "id",
    }),
    ContactTypeMiddleware.validateContactTypeType,
    ContactTypeMiddleware.checkContactTypeNameExists("contactType"),
  ],
  contactTypeController.update,
);

/**
 * @swagger
 * /contact-types/{id}:
 *   delete:
 *     summary: Delete contact type (soft delete)
 *     tags: [ContactType]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Contact type deleted successfully
 *       404:
 *         description: Contact type not found
 */
router.delete(
  "/:id",
  [
    ContactTypeMiddleware.findContactType({
      key: "contactType",
      attribut: "id",
    }),
  ],
  contactTypeController.delete,
);

export { router as contactTypeRoutes };
