import {
  BaseAttributes,
  BaseCreationAttributes,
} from "./base-attributes.interface";

export interface ShippingAgentWarehouseAttributes
  extends BaseAttributes {
  address: string;
  shippingAgentId: string;
  shipmentTypeId: string;
  isExpress: boolean;
  price: number;
  currencyCode: string;
}

export type ShippingAgentWarehouseCreationAttributes =
  BaseCreationAttributes<ShippingAgentWarehouseAttributes>;

export type ShippingAgentWarehouseUpdateAttributes =
  Partial<ShippingAgentWarehouseCreationAttributes>;