import { PaginationOptions } from "@/interfaces/pagination";
import {
  ProductCategoryCreationAttributes,
  ProductCategoryUpdateAttributes,
} from "@/interfaces/product-category.interface";
import ProductCategory from "@/models/product-category.model";
import productCategoryRepository from "@/repository/product-category.repository";
import AppError from "@/utils/app-error";
import PaginationService from "@/utils/pagination";
import { Transaction } from "sequelize";

class ProductCategoryService {
  async getAll(params: PaginationOptions) {
    const { page, limit } = params;

    const { count, rows } = await productCategoryRepository.findAll(params);

    return PaginationService.toPaginationData<ProductCategory>({
      page,
      limit,
      rows,
      count,
    });
  }

  async getAlls() {
    return productCategoryRepository.findAlls();
  }

  async getById(id: string) {
    const productCategory = await productCategoryRepository.findById(id);

    if (!productCategory) {
      throw new AppError("Product category not found", 404);
    }

    return productCategory;
  }

  async create(data: ProductCategoryCreationAttributes) {
    return productCategoryRepository.create(data);
  }

  async update(id: string, data: ProductCategoryUpdateAttributes) {
    const productCategory = await productCategoryRepository.update(id, data);

    if (!productCategory) {
      throw new AppError("Product category not found", 404);
    }

    return productCategory;
  }

  async softDelete(id: string) {
    const productCategory = await productCategoryRepository.softDelete(id);

    if (!productCategory) {
      throw new AppError("Product category not found", 404);
    }

    return productCategory;
  }
  
  async delete(id: string) {
    const productCategory = await productCategoryRepository.delete(id);

    if (!productCategory) {
      throw new AppError("Product category not found", 404);
    }

    return productCategory;
  }

  async seed(
    data: ProductCategoryCreationAttributes[],
    transaction?: Transaction,
  ) {
    return ProductCategory.bulkCreate(data, {
      transaction,
      ignoreDuplicates: true,
    });
  }
}

export default new ProductCategoryService();
