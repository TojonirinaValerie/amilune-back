import { ShippingAgentWarehouseCreateDTO } from "@/dto/shipping-agent-warehouse.dto";
import { PaginationOptions } from "@/interfaces/pagination";
import {
  ShippingAgentWarehouseCreationAttributes,
  ShippingAgentWarehouseUpdateAttributes,
} from "@/interfaces/shipping-agent-warehouse.interface";
import ShippingAgentWarehouse from "@/models/shipping-agent-warehouse.models";
import shippingAgentWarehousePackageTypeRepository from "@/repository/shipping-agent-warehouse-package-type.repository";
import shippingAgentWarehouseRepository from "@/repository/shipping-agent-warehouse.repository";
import AppError from "@/utils/app-error";
import PaginationService from "@/utils/pagination";
import { Transaction } from "sequelize";

class ShippingAgentWarehouseService {
  async getAll(
    params: PaginationOptions & {
      shippingAgentId?: string;
      shipmentTypeId?: string;
      isExpress?: boolean;
    },
  ) {
    const { page, limit } = params;

    const { count, rows } =
      await shippingAgentWarehouseRepository.findAll(params);

    return PaginationService.toPaginationData<ShippingAgentWarehouse>({
      page,
      limit,
      rows,
      count,
    });
  }

  async getAlls(
    params: PaginationOptions & {
      shippingAgentId?: string;
      shipmentTypeId?: string;
      isExpress?: boolean;
    },
  ) {
    return shippingAgentWarehouseRepository.findAlls(params);
  }

  async getById(id: string) {
    const warehouse = await shippingAgentWarehouseRepository.findById(id);

    if (!warehouse) {
      throw new AppError("Shipping agent warehouse not found", 404);
    }

    return warehouse;
  }

  async create(
    data: ShippingAgentWarehouseCreateDTO,
    option?: { transaction: Transaction },
  ) {
    const shippingAgentWarehouse =
      await shippingAgentWarehouseRepository.create(
        data.shippingAgentWarehouse,
        option,
      );
    const shippingAgentWarehousePackageTypes =
      await shippingAgentWarehousePackageTypeRepository.createMany(
        shippingAgentWarehouse.id,
        data.packageTypes,
        option,
      );

    return { shippingAgentWarehouse, shippingAgentWarehousePackageTypes };
  }

  async update(id: string, data: ShippingAgentWarehouseUpdateAttributes) {
    const warehouse = await shippingAgentWarehouseRepository.update(id, data);

    if (!warehouse) {
      throw new AppError("Shipping agent warehouse not found", 404);
    }

    return warehouse;
  }

  async softDelete(id: string) {
    const warehouse = await shippingAgentWarehouseRepository.softDelete(id);

    if (!warehouse) {
      throw new AppError("Shipping agent warehouse not found", 404);
    }

    return warehouse;
  }

  async delete(id: string) {
    const warehouse = await shippingAgentWarehouseRepository.delete(id);

    if (!warehouse) {
      throw new AppError("Shipping agent warehouse not found", 404);
    }

    return warehouse;
  }
}

export default new ShippingAgentWarehouseService();
