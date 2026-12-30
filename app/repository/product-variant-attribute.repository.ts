import { PaginationOptions } from "@/interfaces/pagination";
import {
  ProductVariantAttributeCreationAttributes,
  ProductVariantAttributeUpdateAttributes,
} from "@/interfaces/product-variant-attribute.interface";
import ProductVariantAttribute from "@/models/product-variant-attribute.model";
import {
  FindAndCountOptions,
  FindOptions,
  Op,
  Order,
  Transaction,
} from "sequelize";

class ProductVariantAttributeRepository {
  async findAll(query: PaginationOptions & { productVariantId: string }) {
    const { page, limit, search, productVariantId } = query;
    const offset = (page - 1) * limit;

    const where: any = { productVariantId };

    if (search) {
      where.name = {
        [Op.iLike]: `%${search}%`,
      };
    }

    const order: Order = [[query.sortBy || "name", query.order || "ASC"]];

    return ProductVariantAttribute.findAndCountAll({
      where,
      limit,
      offset,
      order,
    } as FindAndCountOptions);
  }

  async findAlls(query: PaginationOptions & { productVariantId: string }) {
    const { productVariantId } = query;
    const where: any = { productVariantId };

    if (query.search) {
      where.name = {
        [Op.iLike]: `%${query.search}%`,
      };
    }

    const order: Order = [[query.sortBy || "name", query.order || "ASC"]];

    return ProductVariantAttribute.findAll({
      where,
      order,
    } as FindOptions);
  }

  // async findByName(
  //   name: string,
  //   productVariantId: string,
  // ): Promise<ProductVariantAttribute | null> {
  //   return ProductVariantAttribute.findOne({
  //     where: { name, productVariantId },
  //   });
  // }
  
  findByProductAttributeId = async (
    productAttributeId: string,
    productVariantId: string,
  ): Promise<ProductVariantAttribute | null> => {
    return await ProductVariantAttribute.findOne({
      where: {
        productAttributeId,
        productVariantId,
      },
    });
  };

  async findById(id: string): Promise<ProductVariantAttribute | null> {
    return ProductVariantAttribute.findByPk(id);
  }

  async findOne(query: {
    id?: string;
    productVariantId?: string;
    name?: string;
  }): Promise<ProductVariantAttribute | null> {
    const where: any = {};

    if (query.id) {
      where.id = query.id;
    }

    if (query.productVariantId) {
      where.productVariantId = query.productVariantId;
    }

    if (query.name) {
      where.name = query.name;
    }

    return ProductVariantAttribute.findOne({ where });
  }

  async create(
    data: ProductVariantAttributeCreationAttributes,
    option?: { transaction: Transaction },
  ): Promise<ProductVariantAttribute> {
    return ProductVariantAttribute.create(data, option);
  }

  async update(
    id: string,
    data: ProductVariantAttributeUpdateAttributes,
  ): Promise<ProductVariantAttribute | null> {
    const attribute = await ProductVariantAttribute.findByPk(id);

    if (!attribute) return null;

    return attribute.update(data);
  }

  async softDelete(id: string): Promise<ProductVariantAttribute | null> {
    const attribute = await ProductVariantAttribute.findByPk(id);

    if (!attribute) return null;

    await attribute.update({ isDeleted: true });

    return attribute;
  }

  async delete(id: string): Promise<ProductVariantAttribute | null> {
    const attribute = await ProductVariantAttribute.unscoped().findByPk(id);

    if (!attribute) return null;

    await attribute.destroy();

    return attribute;
  }
}

export default new ProductVariantAttributeRepository();
