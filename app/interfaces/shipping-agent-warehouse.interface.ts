import {
  BaseAttributes,
  BaseCreationAttributes,
} from "./base-attributes.interface";

export interface ShippingAgentWarehouseAttributes extends BaseAttributes {
  address: string;
  name: string;
  phone: string;
  shippingAgentId: string;
  shipmentTypeId: string;
  isExpress: boolean;
  price: number;
  currencyCode: string;
  minShippingDays: number;
  maxShippingDays: number;
}

export type ShippingAgentWarehouseCreationAttributes =
  BaseCreationAttributes<ShippingAgentWarehouseAttributes>;

export type ShippingAgentWarehouseUpdateAttributes =
  Partial<ShippingAgentWarehouseCreationAttributes>;
