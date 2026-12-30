import { PaginationOptions } from "@/interfaces/pagination";
import {
  ProductVariantCreationAttributes,
  ProductVariantUpdateAttributes,
} from "@/interfaces/product-variant.interface";
import ProductVariant from "@/models/product-variant.model";
import productVariantRepository from "@/repository/product-variant.repository";
import { dbSequelize } from "@/db-config";
import AppError from "@/utils/app-error";
import PaginationService from "@/utils/pagination";
import { Transaction } from "sequelize";

class ProductVariantService {
  async getAll(
    params: PaginationOptions & {
      productId?: string;
    },
  ) {
    const { page, limit } = params;

    const { count, rows } = await productVariantRepository.findAll(params);

    return PaginationService.toPaginationData<ProductVariant>({
      page,
      limit,
      rows,
      count,
    });
  }

  async getAlls(
    params: PaginationOptions & {
      productId?: string;
    },
  ) {
    return productVariantRepository.findAlls(params);
  }

  async getById(id: string) {
    const variant = await productVariantRepository.findById(id);

    if (!variant) {
      throw new AppError("Product variant not found", 404);
    }

    return variant;
  }

  async create(
    data: ProductVariantCreationAttributes,
    option?: { transaction: Transaction },
  ): Promise<ProductVariant> {
    const createVariant = async () => {
      if (data.isDefault) {
        await productVariantRepository.resetDefault(
          data.productId,
          undefined,
          option,
        );
      }

      return productVariantRepository.create(data, option);
    };

    return createVariant();
  }

  async update(
    id: string,
    data: ProductVariantUpdateAttributes,
    option?: { transaction: Transaction },
  ): Promise<ProductVariant | null> {
    const variant = await this.getById(id);

    const updateVariant = async () => {
      if (data.isDefault === true) {
        await productVariantRepository.resetDefault(
          variant.productId,
          variant.id,
          option,
        );
      }

      const updatedVariant = await productVariantRepository.update(
        id,
        data,
        option,
      );

      if (!updatedVariant) {
        throw new AppError("Product variant not found", 404);
      }

      return updatedVariant;
    };
    return updateVariant();
  }

  async softDelete(id: string) {
    const variant = await productVariantRepository.softDelete(id);

    if (!variant) {
      throw new AppError("Product variant not found", 404);
    }

    return variant;
  }

  async delete(id: string) {
    const variant = await productVariantRepository.delete(id);

    if (!variant) {
      throw new AppError("Product variant not found", 404);
    }

    return variant;
  }
}

export default new ProductVariantService();
