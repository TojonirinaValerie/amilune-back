import { PaginationOptions } from "@/interfaces/pagination";
import {
  ShippingAgentContactAttributes,
  ShippingAgentContactCreationAttributes,
} from "@/interfaces/shipping-agent-contact.interface";
import ContactType from "@/models/contact-type.models";
import ShippingAgentContact from "@/models/shipping-agent-contact.models";
import { CreateOptions, FindAndCountOptions } from "sequelize";

class ShippingAgentRepository {
  async findAllByShippingAgentId(shippingAgentId: string) {
    return await ShippingAgentContact.findAll({
      where: {
        shippingAgentId,
      },
      // attributes: ["id", "value", "createdAt", "updatedAt", "shippingAgentId"],
      include: [
        {
          model: ContactType,
          as: "contactType",
          //   attributes: ["id", "name", "type"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });
  }

  async findByShippingAgentId(
    shippingAgentId: string,
    query: PaginationOptions,
  ) {
    const { page, limit, search } = query;
    const offset: number = (page - 1) * limit;
    const order: any = [[query.sortBy || "createdAt", query.order || "ASC"]];

    return await ShippingAgentContact.findAndCountAll({
      where: {
        shippingAgentId,
      },
      limit,
      offset,
      order,
      attributes: ["id", "value"],
      include: [
        {
          model: ContactType,
          as: "contactType",
          attributes: ["id", "name", "type"],
        },
      ],
    } as FindAndCountOptions);
  }

  async createMany(
    shippingAgentId: string,
    contacts: Omit<ShippingAgentContactCreationAttributes, "shippingAgentId">[],
    options?: CreateOptions<ShippingAgentContactAttributes>,
  ) {
    const data = contacts.map((contact) => ({
      ...contact,
      shippingAgentId,
    }));

    return await ShippingAgentContact.bulkCreate(data, options);
  }

  async softDeleteMany(
    shippingAgentId: string,
    contactIds: string[],
  ): Promise<[affectedCount: number]> {
    return await ShippingAgentContact.update(
      { isDeleted: true },
      {
        where: {
          id: contactIds,
          shippingAgentId,
        },
      },
    );
  }

  async deleteMany(
    shippingAgentId: string,
    contactIds: string[],
  ): Promise<number> {
    return await ShippingAgentContact.destroy({
      where: {
        id: contactIds,
        shippingAgentId,
      },
    });
  }
}
export default new ShippingAgentRepository();
