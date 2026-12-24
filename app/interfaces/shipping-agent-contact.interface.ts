import {
  BaseAttributes,
  BaseCreationAttributes,
} from "./base-attributes.interface";

export interface ShippingAgentContactAttributes extends BaseAttributes {
  contactTypeId: string;
  shippingAgentId: string;
  value: string;
}

export type ShippingAgentContactCreationAttributes =
  BaseCreationAttributes<ShippingAgentContactAttributes>;

export type ShippingAgentContactUpdateAttributes =
  Partial<ShippingAgentContactCreationAttributes>;