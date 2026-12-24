import { PaginationOptions } from "@/interfaces/pagination";
import {
  ShippingAgentAttributes,
  ShippingAgentCreationAttributes,
  ShippingAgentUpdateAttributes,
} from "@/interfaces/shipping-agent.interface";
import ContactType from "@/models/contact-type.models";
import ShippingAgentContact from "@/models/shipping-agent-contact.models";
import ShippingAgent from "@/models/shipping-agent.model";
import { CreateOptions, FindAndCountOptions, Op } from "sequelize";

class ShippingAgentRepository {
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

    return ShippingAgent.findAndCountAll({
      where,
      limit,
      offset,
      order,
    } as FindAndCountOptions);
  }

  async findById(id: string): Promise<ShippingAgent | null> {
    return ShippingAgent.findByPk(id, {
      include: [
        {
          model: ShippingAgentContact,
          as: "contacts",
          required: false,
          attributes: ["id", "value"],
          include: [
            {
              model: ContactType,
              as: "contactType",
              attributes: ["id", "name", "type"],
              required: false,
            },
          ],
        },
      ],
    });
  }

  async findByName(name: string) {
    return ShippingAgent.findOne({
      where: { name },
    });
  }
  async create(
    data: ShippingAgentCreationAttributes,
    options?: CreateOptions<ShippingAgentAttributes>,
  ): Promise<ShippingAgent> {
    return ShippingAgent.create(data, options);
  }

  async update(
    id: string,
    data: ShippingAgentUpdateAttributes,
  ): Promise<ShippingAgent | null> {
    const shippingAgent = await ShippingAgent.findByPk(id);

    if (!shippingAgent) return null;

    return shippingAgent.update(data);
  }

  async softDelete(id: string): Promise<ShippingAgent | null> {
    const shippingAgent = await ShippingAgent.findByPk(id);

    if (!shippingAgent) return null;

    await shippingAgent.update({ isDeleted: true });

    return shippingAgent;
  }

  async delete(id: string): Promise<ShippingAgent | null> {
    const shippingAgent = await ShippingAgent.findByPk(id);

    if (!shippingAgent) return null;

    await shippingAgent.destroy();

    return shippingAgent;
  }
}

export default new ShippingAgentRepository();
