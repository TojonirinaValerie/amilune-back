import { PaginationOptions } from "@/interfaces/pagination";
import {
  ContactTypeCreationAttributes,
  ContactTypeUpdateAttributes,
} from "@/interfaces/contact-type.interface";
import ContactType from "@/models/contact-type.models";
import contactTypeRepository from "@/repository/contact-type.repository";
import AppError from "@/utils/app-error";
import PaginationService from "@/utils/pagination";
import { Transaction } from "sequelize";

class ContactTypeService {
  async getAll(params: PaginationOptions) {
    const { page, limit } = params;

    const { count, rows } = await contactTypeRepository.findAll(params);

    return PaginationService.toPaginationData<ContactType>({
      page,
      limit,
      rows,
      count,
    });
  }
  async getAlls() {
    return contactTypeRepository.findAlls();
  }

  async getById(id: string) {
    const contactType = await contactTypeRepository.findById(id);

    if (!contactType) {
      throw new AppError("Contact type not found", 404);
    }

    return contactType;
  }

  async create(data: ContactTypeCreationAttributes) {
    return contactTypeRepository.create(data);
  }

  async update(id: string, data: ContactTypeUpdateAttributes) {
    const contactType = await contactTypeRepository.update(id, data);

    if (!contactType) {
      throw new AppError("Contact type not found", 404);
    }

    return contactType;
  }

  async delete(id: string) {
    const contactType = await contactTypeRepository.softDelete(id);

    if (!contactType) {
      throw new AppError("Contact type not found", 404);
    }

    return contactType;
  }

  async seed(data: ContactTypeCreationAttributes[], transaction?: Transaction) {
    return await ContactType.bulkCreate(data, {
      transaction,
      ignoreDuplicates: true,
    });
  }
}

export default new ContactTypeService();
