import { Optional } from "sequelize";
import {
  BaseAttributes,
  BaseCreationAttributes,
} from "./base-attributes.interface";

export interface ShippingAgentAttributes extends BaseAttributes {
  name: string;
  logo?: string | null;
}

export type ShippingAgentCreationAttributes =
  BaseCreationAttributes<ShippingAgentAttributes>;

export type ShippingAgentUpdateAttributes =
  Partial<ShippingAgentCreationAttributes>;
