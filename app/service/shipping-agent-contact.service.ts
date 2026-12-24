import {
  ShippingAgentContactAttributes,
  ShippingAgentContactCreationAttributes,
} from "@/interfaces/shipping-agent-contact.interface";
import shippingAgentContactRepository from "@/repository/shipping-agent-contact.repository";
import { CreateOptions } from "sequelize";

class ShippingAgentContactService {
  async getAllContacts(shippingAgentId: string) {
    return await shippingAgentContactRepository.findAllByShippingAgentId(
      shippingAgentId,
    );
  }

  async addContacts(
    shippingAgentId: string,
    contacts: Omit<ShippingAgentContactCreationAttributes, "shippingAgentId">[],
    options?: CreateOptions<ShippingAgentContactAttributes>,
  ) {
    return await shippingAgentContactRepository.createMany(
      shippingAgentId,
      contacts,
      options,
    );
  }

  async softDeleteContacts(shippingAgentId: string, contactIds: string[]) {
    return await shippingAgentContactRepository.softDeleteMany(
      shippingAgentId,
      contactIds,
    );
  }

  async deleteContacts(shippingAgentId: string, contactIds: string[]) {
    return await shippingAgentContactRepository.deleteMany(
      shippingAgentId,
      contactIds,
    );
  }
}
export default new ShippingAgentContactService();
