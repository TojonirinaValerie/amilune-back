import {
  BaseAttributes,
  BaseCreationAttributes,
} from "./base-attributes.interface";

export interface ShippingAgentWarehousePackageTypeAttributes extends BaseAttributes {
  warehouseId: string;
  packageTypeId: string;
}

export type ShippingAgentWarehousePackageTypeCreationAttributes =
  BaseCreationAttributes<ShippingAgentWarehousePackageTypeAttributes>;

export type ShippingAgentWarehousePackageTypeUpdateAttributes =
  Partial<ShippingAgentWarehousePackageTypeCreationAttributes>;
