import { PaginationOptions } from "@/interfaces/pagination";
import {
  ProductAttributeCreationAttributes,
  ProductAttributeUpdateAttributes,
} from "@/interfaces/product-attribute.interface";
import ProductAttribute from "@/models/product-attribute.models";
import { FindAndCountOptions, Op } from "sequelize";

class ProductAttributeRepository {
  async findAll(query: PaginationOptions) {
    const { page, limit, search } = query;
    const offset: number = (page - 1) * limit;
    const order: any = [[query.sortBy || "createdAt", query.order || "ASC"]];

    const where = search
      ? {
          name: {
            [Op.iLike]: `%${search}%`,
          },
        }
      : {};

    return ProductAttribute.findAndCountAll({
      where,
      limit,
      offset,
      order,
    } as FindAndCountOptions);
  }

  async findAlls() {
    return ProductAttribute.findAll({
      order: [["name", "ASC"]],
    });
  }

  async findById(id: string): Promise<ProductAttribute | null> {
    return ProductAttribute.findByPk(id);
  }

  async findByName(name: string): Promise<ProductAttribute | null> {
    return ProductAttribute.findOne({
      where: {
        name: {
          [Op.iLike]: name,
        },
      },
    });
  }

  async create(
    data: ProductAttributeCreationAttributes,
  ): Promise<ProductAttribute> {
    return ProductAttribute.create(data);
  }

  async update(
    id: string,
    data: ProductAttributeUpdateAttributes,
  ): Promise<ProductAttribute | null> {
    const productAttribute = await ProductAttribute.findByPk(id);

    if (!productAttribute) return null;

    return productAttribute.update(data);
  }

  async softDelete(id: string): Promise<ProductAttribute | null> {
    const productAttribute = await ProductAttribute.findByPk(id);

    if (!productAttribute) return null;

    await productAttribute.update({ isDeleted: true });

    return productAttribute;
  }

  async delete(id: string): Promise<ProductAttribute | null> {
    const productAttribute = await ProductAttribute.findByPk(id);

    if (!productAttribute) return null;

    await productAttribute.destroy();

    return productAttribute;
  }
}

export default new ProductAttributeRepository();
