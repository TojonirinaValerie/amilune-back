import { ShippingAgentWarehousePackageTypeCreationAttributes } from "@/interfaces/shipping-agent-warehouse-package-type.interface";
import { ShippingAgentWarehouseCreationAttributes } from "@/interfaces/shipping-agent-warehouse.interface";

export interface ShippingAgentWarehouseCreateDTO {
  shippingAgentId: string;
  shipmentTypeId: string;
  shippingAgentWarehouse: ShippingAgentWarehouseCreationAttributes;
  packageTypes: Omit<
    ShippingAgentWarehousePackageTypeCreationAttributes,
    "warehouseId"
  >[];
}
