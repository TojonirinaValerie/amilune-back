import { PaginationOptions } from "@/interfaces/pagination";
import {
  ProductVariantCreationAttributes,
  ProductVariantUpdateAttributes,
} from "@/interfaces/product-variant.interface";
import ProductAttribute from "@/models/product-attribute.models";
import ProductVariantAttribute from "@/models/product-variant-attribute.model";
import ProductVariant from "@/models/product-variant.model";
import { Op, Order, Transaction } from "sequelize";

class ProductVariantRepository {
  async findAll(
    query: PaginationOptions & {
      productId?: string;
    },
  ) {
    const { page, limit, search, productId } = query;

    const offset = (page - 1) * limit;

    const where: any = {};

    if (search) {
      where.name = {
        [Op.iLike]: `%${search}%`,
      };
    }

    if (productId) {
      where.productId = productId;
    }

    const order: Order = [[query.sortBy || "createdAt", query.order || "ASC"]];

    return ProductVariant.findAndCountAll({
      where,
      limit,
      offset,
      order,
    });
  }

  async findAlls(
    query: PaginationOptions & {
      productId?: string;
    },
  ) {
    const { search, productId } = query;

    const where: any = {};

    if (search) {
      where.name = {
        [Op.iLike]: `%${search}%`,
      };
    }

    if (productId) {
      where.productId = productId;
    }

    return ProductVariant.findAll({
      where,
      order: [
        ["isDefault", "DESC"],
        ["name", query.order || "ASC"],
      ],
    });
  }

  async findById(id: string): Promise<ProductVariant | null> {
    return ProductVariant.findByPk(id, {
      include: [
        {
          model: ProductVariantAttribute,
          as: "attributes",
          required: false,
          include: [
            {
              model: ProductAttribute,
              as: "attribute",
              required: false,
              include: [],
            },
          ],
        },
      ],
      order: [
        [
          { model: ProductVariantAttribute, as: "attributes" },
          { model: ProductAttribute, as: "attribute" },
          "name",
          "ASC",
        ],
      ],
    });
  }

  async findByName(
    productId: string,
    name: string,
  ): Promise<ProductVariant | null> {
    return ProductVariant.findOne({
      where: {
        productId,
        name,
      },
    });
  }

  async findOne(query: {
    id?: string;
    productId?: string;
    name?: string;
    isDefault?: boolean;
  }): Promise<ProductVariant | null> {
    const where: any = {};

    if (query.id) {
      where.id = query.id;
    }

    if (query.productId) {
      where.productId = query.productId;
    }

    if (query.name) {
      where.name = query.name;
    }

    if (query.isDefault !== undefined) {
      where.isDefault = query.isDefault;
    }

    return ProductVariant.findOne({ where });
  }

  async create(
    data: ProductVariantCreationAttributes,
    option?: { transaction: Transaction },
  ): Promise<ProductVariant> {
    return ProductVariant.create(data, option);
  }

  async update(
    id: string,
    data: ProductVariantUpdateAttributes,
    option?: { transaction: Transaction },
  ): Promise<ProductVariant | null> {
    const variant = await ProductVariant.findByPk(id, {
      transaction: option?.transaction,
    });

    if (!variant) return null;

    return variant.update(data, option);
  }

  async resetDefault(
    productId: string,
    excludeId?: string,
    option?: { transaction: Transaction },
  ) {
    const where: any = {
      productId,
      isDefault: true,
    };

    if (excludeId) {
      where.id = { [Op.ne]: excludeId };
    }

    return ProductVariant.update(
      { isDefault: false },
      {
        where,
        ...option,
      },
    );
  }

  async softDelete(id: string): Promise<ProductVariant | null> {
    const variant = await ProductVariant.findByPk(id);

    if (!variant) return null;

    await variant.update({ isDeleted: true });

    return variant;
  }

  async delete(id: string): Promise<ProductVariant | null> {
    const variant = await ProductVariant.unscoped().findByPk(id);

    if (!variant) return null;

    await variant.destroy();

    return variant;
  }
}

export default new ProductVariantRepository();
