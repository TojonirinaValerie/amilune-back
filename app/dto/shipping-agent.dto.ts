import { ShippingAgentContactCreationAttributes } from "@/interfaces/shipping-agent-contact.interface";
import { ShippingAgentCreationAttributes } from "@/interfaces/shipping-agent.interface";

export interface ShippingAgentCreateDTO {
  shippingAgent: ShippingAgentCreationAttributes;
  contacts: Omit<ShippingAgentContactCreationAttributes, "shippingAgentId">[];
}
