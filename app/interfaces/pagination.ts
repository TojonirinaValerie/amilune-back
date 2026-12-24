export type OrderByType = "ASC" | "DESC";

export interface PaginationOptions {
  page: number;
  limit: number;
  search: string;
  sortBy: string;
  order: "ASC" | "DESC";
}

export interface PaginationReturn<T> {
  data: T[];
  pagination: {
    totalRows: number;
    page: number;
    totalPage: number;
  };
}

export interface PaginationDataProps<T> {
  limit: number;
  page: number;
  count: number;
  rows: T[];
}
