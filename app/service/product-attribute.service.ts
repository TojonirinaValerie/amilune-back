import { PaginationOptions } from "@/interfaces/pagination";
import {
  ProductAttributeCreationAttributes,
  ProductAttributeUpdateAttributes,
} from "@/interfaces/product-attribute.interface";
import ProductAttribute from "@/models/product-attribute.models";
import productAttributeRepository from "@/repository/product-attribute.repository";
import AppError from "@/utils/app-error";
import PaginationService from "@/utils/pagination";
import { Transaction } from "sequelize";

class ProductAttributeService {
  async getAll(params: PaginationOptions) {
    const { page, limit } = params;

    const { count, rows } = await productAttributeRepository.findAll(params);

    return PaginationService.toPaginationData<ProductAttribute>({
      page,
      limit,
      rows,
      count,
    });
  }

  async getAlls() {
    return productAttributeRepository.findAlls();
  }

  async getById(id: string) {
    const productAttribute = await productAttributeRepository.findById(id);

    if (!productAttribute) {
      throw new AppError("Product attribute not found", 404);
    }

    return productAttribute;
  }

  async create(data: ProductAttributeCreationAttributes) {
    return productAttributeRepository.create(data);
  }

  async update(id: string, data: ProductAttributeUpdateAttributes) {
    const productAttribute = await productAttributeRepository.update(id, data);

    if (!productAttribute) {
      throw new AppError("Product attribute not found", 404);
    }

    return productAttribute;
  }

  async softDelete(id: string) {
    const productAttribute = await productAttributeRepository.softDelete(id);

    if (!productAttribute) {
      throw new AppError("Product attribute not found", 404);
    }

    return productAttribute;
  }

  async delete(id: string) {
    const productAttribute = await productAttributeRepository.delete(id);

    if (!productAttribute) {
      throw new AppError("Product attribute not found", 404);
    }

    return productAttribute;
  }

  async seed(
    data: ProductAttributeCreationAttributes[],
    transaction?: Transaction,
  ) {
    return ProductAttribute.bulkCreate(data, {
      transaction,
      ignoreDuplicates: true,
    });
  }
}

export default new ProductAttributeService();
