import { PaginationOptions } from "@/interfaces/pagination";
import {
  ProductCreationAttributes,
  ProductUpdateAttributes,
} from "@/interfaces/product.interface";
import Product from "@/models/product.models";
import productRepository from "@/repository/product.repository";
import AppError from "@/utils/app-error";
import PaginationService from "@/utils/pagination";

class ProductService {
  async getAll(params: PaginationOptions & { categoryId?: string }) {
    const { page, limit } = params;

    const { count, rows } = await productRepository.findAll(params);

    return PaginationService.toPaginationData<Product>({
      page,
      limit,
      rows,
      count,
    });
  }

  async getAlls(productCategoryId?: string) {
    return productRepository.findAlls(productCategoryId);
  }

  async getById(id: string) {
    const product = await productRepository.findById(id);

    if (!product) {
      throw new AppError("Product not found", 404);
    }

    return product;
  }

  async create(data: ProductCreationAttributes) {
    return productRepository.create(data);
  }

  async update(id: string, data: ProductUpdateAttributes) {
    const product = await productRepository.update(id, data);

    if (!product) {
      throw new AppError("Product not found", 404);
    }

    return product;
  }

  async softDelete(id: string) {
    const product = await productRepository.softDelete(id);

    if (!product) {
      throw new AppError("Product not found", 404);
    }

    return product;
  }

  async delete(id: string) {
    const product = await productRepository.delete(id);

    if (!product) {
      throw new AppError("Product not found", 404);
    }

    return product;
  }
}

export default new ProductService();
