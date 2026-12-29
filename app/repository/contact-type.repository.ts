import { PaginationOptions } from "@/interfaces/pagination";
import {
  ContactTypeCreationAttributes,
  ContactTypeUpdateAttributes,
} from "@/interfaces/contact-type.interface";
import ContactType from "@/models/contact-type.models";
import { FindAndCountOptions, Op } from "sequelize";

class ContactTypeRepository {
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

    return ContactType.findAndCountAll({
      where,
      limit,
      offset,
      order,
    } as FindAndCountOptions);
  }

  async findAlls() {
    return ContactType.findAll({ order: [["name", "ASC"]] });
  }

  async findById(id: string): Promise<ContactType | null> {
    return ContactType.findByPk(id);
  }

  async findByName(name: string): Promise<ContactType | null> {
    return ContactType.findOne({
      where: { name },
    });
  }

  async create(data: ContactTypeCreationAttributes): Promise<ContactType> {
    return ContactType.create(data);
  }

  async update(
    id: string,
    data: ContactTypeUpdateAttributes,
  ): Promise<ContactType | null> {
    const contactType = await ContactType.findByPk(id);

    if (!contactType) return null;

    return contactType.update(data);
  }

  async softDelete(id: string): Promise<ContactType | null> {
    const contactType = await ContactType.findByPk(id);

    if (!contactType) return null;

    await contactType.update({ isDeleted: true });

    return contactType;
  }

  async delete(id: string): Promise<ContactType | null> {
    const contactType = await ContactType.findByPk(id);

    if (!contactType) return null;

    await contactType.destroy();

    return contactType;
  }
}

export default new ContactTypeRepository();
