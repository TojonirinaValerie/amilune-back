export interface Currency {
  iso_code: string;
  iso_numeric: number | null;
  name: string;
  symbol: string;
  subunit_to_unit: number;
  type: "currency" | "crypto";
  start_date: Date;
  end_date: Date;
}
export interface ExchangeRate {
  date: string;
  base: string;
  quote: string;
  rate: number;
}

// export interface CurrencyRateResponse {
//   date: string;
//   base: string;
//   quote: string;
//   rates: number;
// }
