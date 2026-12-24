import { PaginationDataProps, PaginationReturn } from "@/interfaces/pagination";

class PaginationService {
  static toPaginationData<T>(
    data: PaginationDataProps<T>,
  ): PaginationReturn<T> {
    const { rows, count, page, limit } = data;
    return {
      data: rows,
      pagination: {
        totalRows: count,
        page,
        totalPage: Math.ceil(count / limit),
      },
    };
  }
}

export default PaginationService;
