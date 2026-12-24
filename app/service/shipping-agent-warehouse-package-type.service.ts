import { ShippingAgentWarehousePackageTypeCreationAttributes } from "@/interfaces/shipping-agent-warehouse-package-type.interface";
import shippingAgentWarehousePackageTypeRepository from "@/repository/shipping-agent-warehouse-package-type.repository";
import { PaginationOptions } from "@/interfaces/pagination";
import PaginationService from "@/utils/pagination";
import ShippingAgentWarehouse from "@/models/shipping-agent-warehouse.models";
import ShippingAgentWarehousePackageType from "@/models/shipping-agent-warehouse-package-type.model";

class ShippingAgentWarehousePackageTypeService {
  async getAllPackageTypes(warehouseId: string) {
    return await shippingAgentWarehousePackageTypeRepository.findAllByWarehouseId(
      warehouseId,
    );
  }

  async getPackageTypes(warehouseId: string, params: PaginationOptions) {
    const { page, limit } = params;

    const { count, rows } =
      await shippingAgentWarehousePackageTypeRepository.findByWarehouseId(
        warehouseId,
        params,
      );

    return PaginationService.toPaginationData<ShippingAgentWarehousePackageType>(
      {
        page,
        limit,
        rows,
        count,
      },
    );
  }

  async addPackageTypes(
    warehouseId: string,
    packageTypes: Omit<
      ShippingAgentWarehousePackageTypeCreationAttributes,
      "warehouseId"
    >[],
  ) {
    return await shippingAgentWarehousePackageTypeRepository.createMany(
      warehouseId,
      packageTypes,
    );
  }

  async softDeletePackageTypes(warehouseId: string, packageTypeIds: string[]) {
    return await shippingAgentWarehousePackageTypeRepository.softDeleteMany(
      warehouseId,
      packageTypeIds,
    );
  }

  async deletePackageTypes(warehouseId: string, packageTypeIds: string[]) {
    return await shippingAgentWarehousePackageTypeRepository.deleteMany(
      warehouseId,
      packageTypeIds,
    );
  }
}

export default new ShippingAgentWarehousePackageTypeService();
