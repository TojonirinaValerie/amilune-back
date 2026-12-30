import { PaginationOptions } from "@/interfaces/pagination";
import {
  PackageTypeCreationAttributes,
  PackageTypeUpdateAttributes,
} from "@/interfaces/package-type.interface";
import packageTypeRepository from "@/repository/package-type.repository";
import AppError from "@/utils/app-error";
import PaginationService from "@/utils/pagination";
import PackageType from "@/models/package-type.model";
import { Transaction } from "sequelize";

class PackageTypeService {
  async getAll(params: PaginationOptions) {
    const { page, limit } = params;

    const { count, rows } = await packageTypeRepository.findAll(params);

    return PaginationService.toPaginationData<PackageType>({
      page,
      limit,
      rows,
      count,
    });
  }
  async getAlls() {
    return packageTypeRepository.findAlls();
  }

  async getById(id: string) {
    const packageType = await packageTypeRepository.findById(id);

    if (!packageType) {
      throw new AppError("Package type not found", 404);
    }

    return packageType;
  }

  async create(data: PackageTypeCreationAttributes) {
    return packageTypeRepository.create(data);
  }

  async update(id: string, data: PackageTypeUpdateAttributes) {
    const packageType = await packageTypeRepository.update(id, data);

    if (!packageType) {
      throw new AppError("Package type not found", 404);
    }

    return packageType;
  }

  async softDelete(id: string) {
    const packageType = await packageTypeRepository.softDelete(id);

    if (!packageType) {
      throw new AppError("Package type not found", 404);
    }

    return packageType;
  }
  async delete(id: string) {
    const packageType = await packageTypeRepository.delete(id);

    if (!packageType) {
      throw new AppError("Package type not found", 404);
    }

    return packageType;
  }

  async seed(data: PackageTypeCreationAttributes[], transaction?: Transaction) {
    return await PackageType.bulkCreate(data, {
      transaction,
      ignoreDuplicates: true,
    });
  }
}

export default new PackageTypeService();
