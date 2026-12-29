import CurrencyService from "@/service/currency.service";
import { Request, Response, NextFunction } from "express";

class CurrencyController {
  /**
   * @desc Get all available currencies
   * @route GET /api/currencies
   */
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const currencies = await CurrencyService.getCurrencies();

      res.handler.successResponse(
        "Currencies retrieved successfully.",
        currencies,
      );
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Get exchange rates
   * @route GET /api/currencies/rates
   */
  async getExchangeRates(req: Request, res: Response, next: NextFunction) {
    try {
      const base = req.query.base?.toString().toUpperCase() || "MGA";

      const targets = req.query.targets
        ? req.query.targets
            .toString()
            .split(",")
            .map((target) => target.trim().toUpperCase())
        : undefined;

      const rates = await CurrencyService.getExchangeRates(base, targets);

      res.handler.successResponse(
        "Exchange rates retrieved successfully.",
        rates,
      );
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * @desc Get a specific exchange rate
   * @route GET /api/currencies/rate
   */
  async getExchangeRate(req: Request, res: Response, next: NextFunction) {
    try {
      const base = req.query.base?.toString().toUpperCase();
      const target = req.query.target?.toString().toUpperCase();

      if (!base || !target) {
        res.handler.badRequest("Both base and target currencies are required.");
        return;
      }

      const rate = await CurrencyService.getExchangeRate(base, target);

      res.handler.successResponse(
        "Exchange rate retrieved successfully.",
        rate,
      );
      return;
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get currency detail by ISO code
   */
  async getCurrencyDetail(req: Request, res: Response, next: NextFunction) {
    try {
      const currencyIsoCode = (
        req.params.currencyIsoCode as string
      ).toUpperCase();
      
      const currency =
        await CurrencyService.getCurrencyDetailByIsoCode(currencyIsoCode);

      res.handler.successResponse("Currency retrieved successfully.", currency);
      return;
    } catch (error) {
      next(error);
    }
  }
}

export default new CurrencyController();
