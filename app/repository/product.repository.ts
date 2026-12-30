import { PaginationOptions } from "@/interfaces/pagination";
import {
  ProductCreationAttributes,
  ProductUpdateAttributes,
} from "@/interfaces/product.interface";
import Product from "@/models/product.models";
import { FindAndCountOptions, Op } from "sequelize";

class ProductRepository {
  async findAll(query: PaginationOptions & { categoryId?: string }) {
    const { page, limit, search, categoryId } = query;
    const offset: number = (page - 1) * limit;
    const order: any = [[query.sortBy || "createdAt", query.order || "ASC"]];

    const where: any = {};

    if (search) {
      where.name = {
        [Op.iLike]: `%${search}%`,
      };
    }

    if (categoryId) {
      where.categoryId = categoryId;
    }

    return Product.findAndCountAll({
      where,
      limit,
      offset,
      order,
    } as FindAndCountOptions);
  }

  async findAlls(categoryId?: string) {
    const where: any = {};
    if (categoryId) {
      where.categoryId = categoryId;
    }
    return Product.findAll({
      order: [["name", "ASC"]],
      where,
    });
  }

  async findById(id: string): Promise<Product | null> {
    return Product.findByPk(id);
  }

  async findByName(name: string): Promise<Product | null> {
    return Product.findOne({
      where: { name },
    });
  }

  async create(data: ProductCreationAttributes): Promise<Product> {
    return Product.create(data);
  }

  async update(
    id: string,
    data: ProductUpdateAttributes,
  ): Promise<Product | null> {
    const product = await Product.findByPk(id);

    if (!product) return null;

    return product.update(data);
  }

  async softDelete(id: string): Promise<Product | null> {
    const product = await Product.findByPk(id);

    if (!product) return null;

    await product.update({ isDeleted: true });

    return product;
  }

  async delete(id: string): Promise<Product | null> {
    const product = await Product.findByPk(id);

    if (!product) return null;

    await product.destroy();

    return product;
  }
}

export default new ProductRepository();
