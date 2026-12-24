import {
  BaseAttributes,
  BaseCreationAttributes,
} from "./base-attributes.interface";

export interface ShipmentTypeAttributes extends BaseAttributes {
  name: string;
}

export type ShipmentTypeCreationAttributes =
  BaseCreationAttributes<ShipmentTypeAttributes>;

export type ShipmentTypeUpdateAttributes =
  Partial<ShipmentTypeCreationAttributes>;