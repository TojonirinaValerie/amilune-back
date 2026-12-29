import { PaginationOptions } from "@/interfaces/pagination";
import { ShippingAgentContactCreationAttributes } from "@/interfaces/shipping-agent-contact.interface";
import {
  ShippingAgentCreationAttributes,
  ShippingAgentUpdateAttributes,
} from "@/interfaces/shipping-agent.interface";
import ShippingAgent from "@/models/shipping-agent.model";
import shippingAgentContactRepository from "@/repository/shipping-agent-contact.repository";
import shippingAgentRepository from "@/repository/shipping-agent.repository";
import AppError from "@/utils/app-error";
import PaginationService from "@/utils/pagination";
import shippingAgentContactService from "./shipping-agent-contact.service";
import dbSequelize from "@/db-config";
import { ShippingAgentCreateDTO } from "@/dto/shipping-agent.dto";
import { Transaction } from "sequelize";
import ShippingAgentContact from "@/models/shipping-agent-contact.models";

class ShippingAgentService {
  async getAll(params: PaginationOptions) {
    const { page, limit } = params;

    const { count, rows } = await shippingAgentRepository.findAll(params);

    return PaginationService.toPaginationData<ShippingAgent>({
      page,
      limit,
      rows,
      count,
    });
  }

  async getById(id: string) {
    const shippingAgent = await shippingAgentRepository.findById(id);

    if (!shippingAgent) {
      throw new AppError("Shipping agent not found", 404);
    }

    return shippingAgent;
  }

  async create(
    data: ShippingAgentCreateDTO,
    option?: { transaction: Transaction },
  ): Promise<{
    shippingAgent: ShippingAgent;
    contact?: ShippingAgentContact[];
  }> {
    const shippingAgent = await shippingAgentRepository.create(
      data.shippingAgent,
      option,
    );
    if (data.contacts) {
      const contact = await shippingAgentContactService.addContacts(
        shippingAgent.id,
        data.contacts,
        option,
      );
      return { shippingAgent, contact };
    }

    return { shippingAgent };
  }

  async update(id: string, data: ShippingAgentUpdateAttributes) {
    return shippingAgentRepository.update(id, data);
  }

  async delete(id: string) {
    return shippingAgentRepository.softDelete(id);
  }
}

export default new ShippingAgentService();
