import axios from "axios";

import type { Currency, ExchangeRate } from "@/interfaces/currency.interface";
import AppError from "@/utils/app-error";

const API_URL = "https://api.frankfurter.dev/v2";

class CurrencyService {
  /**
   * Get all available currencies
   */
  async getCurrencies(): Promise<Currency[]> {
    const { data } = await axios.get<Currency[]>(`${API_URL}/currencies`);

    return data.filter((currency) => currency.type === "currency");
  }

  /**
   * Get currency detail
   */
  async getCurrencyDetailByIsoCode(currencyIsoCode: string): Promise<Currency> {
    const { data } = await axios.get<Currency[]>(`${API_URL}/currencies`);

    const currency = data.find((item) => item.iso_code == currencyIsoCode);
    if (!currency) {
      throw new AppError("Currency not found", 404);
    }
    return currency;
  }
  /**
   * Get exchange rates
   */
  async getExchangeRates(
    base: string,
    quotes?: string[],
  ): Promise<ExchangeRate[]> {
    const params: Record<string, string> = {};

    if (quotes?.length) {
      params.quotes = quotes.join(",");
    }

    const { data } = await axios.get<ExchangeRate[]>(`${API_URL}/rates`, {
      params: {
        base,
        ...params,
      },
    });

    return data;
  }

  /**
   * Get a specific exchange rate
   */
  async getExchangeRate(base: string, quotes: string): Promise<ExchangeRate> {
    const { data } = await axios.get<ExchangeRate[]>(`${API_URL}/rates`, {
      params: {
        base,
        quotes,
      },
    });
    console.log(data);
    if (data.length == 0) {
      throw new AppError("Exchange Rate not found", 404);
    }

    return data[0];
  }
}

export default new CurrencyService();
