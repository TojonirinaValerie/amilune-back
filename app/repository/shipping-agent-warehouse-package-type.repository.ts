import { PaginationOptions } from "@/interfaces/pagination";
import { ShippingAgentWarehousePackageTypeCreationAttributes } from "@/interfaces/shipping-agent-warehouse-package-type.interface";
import PackageType from "@/models/package-type.model";
import ShippingAgentWarehousePackageType from "@/models/shipping-agent-warehouse-package-type.model";
import { FindAndCountOptions, Transaction } from "sequelize";

class ShippingAgentWarehousePackageTypeRepository {
  async findAllByWarehouseId(warehouseId: string) {
    return await ShippingAgentWarehousePackageType.findAll({
      where: {
        warehouseId,
        isDeleted: false,
      },
      include: [
        {
          model: PackageType,
          as: "packageTypes",
        },
      ],
      order: [["createdAt", "DESC"]],
    });
  }

  async findByWarehouseId(warehouseId: string, query: PaginationOptions) {
    const { page, limit } = query;
    const offset: number = (page - 1) * limit;
    const order: any = [[query.sortBy || "createdAt", query.order || "ASC"]];

    return ShippingAgentWarehousePackageType.findAndCountAll({
      where: {
        warehouseId,
        isDeleted: false,
      },
      limit,
      offset,
      order,
      include: [
        {
          model: PackageType,
          as: "packageType",
        },
      ],
      distinct: true,
    } as FindAndCountOptions);
  }

  async createMany(
    warehouseId: string,
    packageTypes: Omit<
      ShippingAgentWarehousePackageTypeCreationAttributes,
      "warehouseId"
    >[],
    option?: { transaction: Transaction },
  ) {
    const data = packageTypes.map((packageType) => ({
      ...packageType,
      warehouseId,
    }));

    return ShippingAgentWarehousePackageType.bulkCreate(data, option);
  }

  async softDeleteMany(
    warehouseId: string,
    packageTypeIds: string[],
  ): Promise<[affectedCount: number]> {
    return await ShippingAgentWarehousePackageType.update(
      { isDeleted: true },
      {
        where: {
          id: packageTypeIds,
          warehouseId,
          isDeleted: false,
        },
      },
    );
  }

  async deleteMany(
    warehouseId: string,
    packageTypeIds: string[],
  ): Promise<number> {
    return await ShippingAgentWarehousePackageType.destroy({
      where: {
        id: packageTypeIds,
        warehouseId,
      },
    });
  }
}

export default new ShippingAgentWarehousePackageTypeRepository();
