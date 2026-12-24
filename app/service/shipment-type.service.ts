import { PaginationOptions } from "@/interfaces/pagination";
import {
  ShipmentTypeCreationAttributes,
  ShipmentTypeUpdateAttributes,
} from "@/interfaces/shipment-type.interface";
import shipmentTypeRepository from "@/repository/shipment-type.repository";
import AppError from "@/utils/app-error";
import PaginationService from "@/utils/pagination";
import ShipmentType from "@/models/shipment-type.model";
import { Transaction } from "sequelize";

class ShipmentTypeService {
  async getAll(params: PaginationOptions) {
    const { page, limit } = params;

    const { count, rows } = await shipmentTypeRepository.findAll(params);

    return PaginationService.toPaginationData<ShipmentType>({
      page,
      limit,
      rows,
      count,
    });
  }

  async getById(id: string) {
    const shipmentType = await shipmentTypeRepository.findById(id);

    if (!shipmentType) {
      throw new AppError("Shipment type not found", 404);
    }

    return shipmentType;
  }

  async create(data: ShipmentTypeCreationAttributes) {
    return shipmentTypeRepository.create(data);
  }

  async update(id: string, data: ShipmentTypeUpdateAttributes) {
    const shipmentType = await shipmentTypeRepository.update(id, data);

    if (!shipmentType) {
      throw new AppError("Shipment type not found", 404);
    }

    return shipmentType;
  }

  async delete(id: string) {
    const shipmentType = await shipmentTypeRepository.softDelete(id);

    if (!shipmentType) {
      throw new AppError("Shipment type not found", 404);
    }

    return shipmentType;
  }

  async seed(
    data: ShipmentTypeCreationAttributes[],
    transaction?: Transaction,
  ) {
    return await ShipmentType.bulkCreate(data, {
      transaction,
      ignoreDuplicates: true,
    });
  }
}

export default new ShipmentTypeService();
