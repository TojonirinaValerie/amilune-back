import { PaginationOptions } from "@/interfaces/pagination";
import {
  PackageTypeCreationAttributes,
  PackageTypeUpdateAttributes,
} from "@/interfaces/package-type.interface";
import { FindAndCountOptions, Op } from "sequelize";
import PackageType from "@/models/package-type.model";

class PackageTypeRepository {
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

    return PackageType.findAndCountAll({
      where,
      limit,
      offset,
      order,
    } as FindAndCountOptions);
  }

  async findAlls() {
    return PackageType.findAll();
  }

  async findById(id: string): Promise<PackageType | null> {
    return PackageType.findByPk(id);
  }

  async findByName(name: string): Promise<PackageType | null> {
    return PackageType.findOne({
      where: { name },
    });
  }

  async create(data: PackageTypeCreationAttributes): Promise<PackageType> {
    return PackageType.create(data);
  }

  async update(
    id: string,
    data: PackageTypeUpdateAttributes,
  ): Promise<PackageType | null> {
    const packageType = await PackageType.findByPk(id);

    if (!packageType) return null;

    return packageType.update(data);
  }

  async softDelete(id: string): Promise<PackageType | null> {
    const packageType = await PackageType.findByPk(id);

    if (!packageType) return null;

    await packageType.update({ isDeleted: true });

    return packageType;
  }

  async delete(id: string): Promise<PackageType | null> {
    const packageType = await PackageType.findByPk(id);

    if (!packageType) return null;

    await packageType.destroy();

    return packageType;
  }
}

export default new PackageTypeRepository();
