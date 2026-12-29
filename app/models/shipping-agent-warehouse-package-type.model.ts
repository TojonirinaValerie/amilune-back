import { DataTypes, Model } from "sequelize";
import { dbSequelize } from "@/db-config";
import PackageType from "./package-type.model";
import ShippingAgentWarehouse from "./shipping-agent-warehouse.models";
import {
  ShippingAgentWarehousePackageTypeAttributes,
  ShippingAgentWarehousePackageTypeCreationAttributes,
} from "@/interfaces/shipping-agent-warehouse-package-type.interface";

class ShippingAgentWarehousePackageType
  extends Model<
    ShippingAgentWarehousePackageTypeAttributes,
    ShippingAgentWarehousePackageTypeCreationAttributes
  >
  implements ShippingAgentWarehousePackageTypeAttributes
{
  public id!: string;
  public warehouseId!: string;
  public packageTypeId!: string;

  public isDeleted!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ShippingAgentWarehousePackageType.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    warehouseId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: ShippingAgentWarehouse,
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    packageTypeId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: PackageType,
        key: "id",
      },
    },
    isDeleted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },

    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize: dbSequelize,
    modelName: "shipping_agent_warehouse_package_type",
    tableName: "shipping_agent_warehouse_package_types",
    timestamps: true,
  },
);

export default ShippingAgentWarehousePackageType;
