import { PaginationOptions } from "@/interfaces/pagination";
import {
  ProductVariantAttributeCreationAttributes,
  ProductVariantAttributeUpdateAttributes,
} from "@/interfaces/product-variant-attribute.interface";
import ProductVariantAttribute from "@/models/product-variant-attribute.model";
import productVariantAttributeRepository from "@/repository/product-variant-attribute.repository";
import AppError from "@/utils/app-error";
import PaginationService from "@/utils/pagination";
import { Transaction } from "sequelize";

class ProductVariantAttributeService {
  async getAll(
    params: PaginationOptions & {
      productVariantId: string;
    },
  ) {
    const { page, limit } = params;

    const { count, rows } =
      await productVariantAttributeRepository.findAll(params);

    return PaginationService.toPaginationData<ProductVariantAttribute>({
      page,
      limit,
      rows,
      count,
    });
  }

  async getById(id: string) {
    const attribute = await productVariantAttributeRepository.findById(id);

    if (!attribute) {
      throw new AppError("Product variant attribute not found", 404);
    }

    return attribute;
  }

  async getAlls(params: PaginationOptions & { productVariantId: string }) {
    return productVariantAttributeRepository.findAlls(params);
  }

  async create(
    data: ProductVariantAttributeCreationAttributes,
    option?: { transaction: Transaction },
  ) {
    return productVariantAttributeRepository.create(data, option);
  }

  async update(id: string, data: ProductVariantAttributeUpdateAttributes) {
    const attribute = await productVariantAttributeRepository.update(id, data);

    if (!attribute) {
      throw new AppError("Product variant attribute not found", 404);
    }

    return attribute;
  }

  async softDelete(id: string) {
    const attribute = await productVariantAttributeRepository.softDelete(id);

    if (!attribute) {
      throw new AppError("Product variant attribute not found", 404);
    }

    return attribute;
  }

  async delete(id: string) {
    const attribute = await productVariantAttributeRepository.delete(id);

    if (!attribute) {
      throw new AppError("Product variant attribute not found", 404);
    }

    return attribute;
  }
}

export default new ProductVariantAttributeService();
