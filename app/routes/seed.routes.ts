import { clearData, seedData } from "@/controllers/seed.controller";
import { Router } from "express";

const router = Router();

/**
 * @author tojo
 * @swagger
 * /seed:
 *   get:
 *     summary: Seed All Default Data
 *     x-author: tojo
 *     tags:
 *       - Seed
 *     responses:
 *       201:
 *         description: Create Successfully
 */

router.get("/", seedData);

/**
 * @author tojo
 * @swagger
 * /seed/clear:
 *   get:
 *     summary: Seed All Default Data
 *     x-author: tojo
 *     tags:
 *       - Seed
 *     responses:
 *       201:
 *         description: Create Successfully
 */

router.get("/clear", clearData);

export { router as seedRoute };
