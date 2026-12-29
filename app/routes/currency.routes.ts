import { Router } from "express";
import CurrencyController from "@/controllers/currency.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   - name: Currency
 *     description: Currency and exchange rate management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Currency:
 *       type: object
 *       properties:
 *         code:
 *           type: string
 *           example: USD
 *         name:
 *           type: string
 *           example: United States Dollar
 *         symbol:
 *           type: string
 *           example: $
 *         type:
 *           type: string
 *           enum: [currency, crypto]
 *           example: currency
 *
 *     ExchangeRate:
 *       type: object
 *       properties:
 *         base:
 *           type: string
 *           example: EUR
 *         target:
 *           type: string
 *           example: USD
 *         rate:
 *           type: number
 *           example: 1.08
 *         date:
 *           type: string
 *           format: date
 *           example: "2026-12-26"
 */

/**
 * @swagger
 * /currencies:
 *   get:
 *     summary: Get all available currencies
 *     tags: [Currency]
 *     responses:
 *       200:
 *         description: Currencies retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Currency'
 */
router.get("/", CurrencyController.getAll);

/**
 * @swagger
 * /currencies/rates:
 *   get:
 *     summary: Get exchange rates for a base currency
 *     tags: [Currency]
 *     parameters:
 *       - in: query
 *         name: base
 *         required: false
 *         schema:
 *           type: string
 *           default: EUR
 *         description: Base currency code
 *       - in: query
 *         name: targets
 *         required: false
 *         schema:
 *           type: string
 *         description: Comma-separated target currency codes
 *         example: USD,MGA,CNY
 *     responses:
 *       200:
 *         description: Exchange rates retrieved successfully
 *       400:
 *         description: Invalid currency
 */
router.get("/rates", CurrencyController.getExchangeRates);

/**
 * @swagger
 * /currencies/rate:
 *   get:
 *     summary: Get a specific exchange rate
 *     tags: [Currency]
 *     parameters:
 *       - in: query
 *         name: base
 *         required: true
 *         schema:
 *           type: string
 *         example: USD
 *       - in: query
 *         name: target
 *         required: true
 *         schema:
 *           type: string
 *         example: MGA
 *     responses:
 *       200:
 *         description: Exchange rate retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ExchangeRate'
 *       400:
 *         description: Missing currency parameters
 *       404:
 *         description: Exchange rate not found
 */
router.get("/rate", CurrencyController.getExchangeRate);

/**
 * @swagger
 * /currencies/{currencyIsoCode}:
 *   get:
 *     summary: Get currency detail by ISO code
 *     description: Retrieve currency information using its ISO 4217 code.
 *     tags: [Currency]
 *     parameters:
 *       - in: path
 *         name: currencyIsoCode
 *         required: true
 *         schema:
 *           type: string
 *           example: USD
 *         description: Three-letter ISO currency code.
 *     responses:
 *       200:
 *         description: Currency details retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 iso_code:
 *                   type: string
 *                   example: USD
 *                 name:
 *                   type: string
 *                   example: United States Dollar
 *                 symbol:
 *                   type: string
 *                   example: $
 *       404:
 *         description: Currency not found
 *       500:
 *         description: Internal server error
 */
router.get(
  "/:currencyIsoCode",
  CurrencyController.getCurrencyDetail
);

export { router as currencyRoutes };