import { DataTypes, Model } from "sequelize";
import { dbSequelize } from "@/db-config";
import ShippingAgent from "./shipping-agent.model";
import ShipmentType from "./shipment-type.model";
import {
  ShippingAgentWarehouseAttributes,
  ShippingAgentWarehouseCreationAttributes,
} from "@/interfaces/shipping-agent-warehouse.interface";

class ShippingAgentWarehouse
  extends Model<
    ShippingAgentWarehouseAttributes,
    ShippingAgentWarehouseCreationAttributes
  >
  implements ShippingAgentWarehouseAttributes
{
  public id!: string;
  public address!: string;
  public name!: string;
  public phone!: string;

  public shippingAgentId!: string;
  public shipmentTypeId!: string;

  public isExpress!: boolean;

  public price!: number;
  public currencyCode!: string;

  public minShippingDays!: number;
  public maxShippingDays!: number;

  // public contact!: Conta;
  public isDeleted!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ShippingAgentWarehouse.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    phone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    shippingAgentId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: ShippingAgent, key: "id" },
    },
    shipmentTypeId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: ShipmentType, key: "id" },
    },

    isExpress: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    price: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    currencyCode: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    minShippingDays: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    maxShippingDays: {
      type: DataTypes.INTEGER,
      allowNull: false,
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
    modelName: "shipping_agent_warehouse",
    tableName: "shipping_agent_warehouses",
    timestamps: true,
    defaultScope: {
      where: { isDeleted: false },
    },
  },
);

export default ShippingAgentWarehouse;
