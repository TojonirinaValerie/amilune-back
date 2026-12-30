import { PaginationOptions } from "@/interfaces/pagination";
import {
  ProductCategoryCreationAttributes,
  ProductCategoryUpdateAttributes,
} from "@/interfaces/product-category.interface";
import ProductCategory from "@/models/product-category.model";
import { FindAndCountOptions, Op } from "sequelize";

class ProductCategoryRepository {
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

    return ProductCategory.findAndCountAll({
      where,
      limit,
      offset,
      order,
    } as FindAndCountOptions);
  }

  async findAlls() {
    return ProductCategory.findAll({
      order: [["name", "ASC"]],
    });
  }

  async findById(id: string): Promise<ProductCategory | null> {
    return ProductCategory.findByPk(id);
  }

  async findByName(name: string): Promise<ProductCategory | null> {
    return ProductCategory.findOne({
      where: {
        name: {
          [Op.iLike]: name,
        },
      },
    });
  }

  async create(
    data: ProductCategoryCreationAttributes,
  ): Promise<ProductCategory> {
    return ProductCategory.create(data);
  }

  async update(
    id: string,
    data: ProductCategoryUpdateAttributes,
  ): Promise<ProductCategory | null> {
    const productCategory = await ProductCategory.findByPk(id);

    if (!productCategory) return null;

    return productCategory.update(data);
  }

  async softDelete(id: string): Promise<ProductCategory | null> {
    const productCategory = await ProductCategory.findByPk(id);

    if (!productCategory) return null;

    await productCategory.update({ isDeleted: true });

    return productCategory;
  }

  async delete(id: string): Promise<ProductCategory | null> {
    const productCategory = await ProductCategory.findByPk(id);

    if (!productCategory) return null;

    await productCategory.destroy();

    return productCategory;
  }
}

export default new ProductCategoryRepository();
