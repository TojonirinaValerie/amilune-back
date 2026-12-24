import { DataTypes, Model } from "sequelize";
import { dbSequelize } from "@/db-config";
import ShippingAgentContact from "./shipping-agent-contact.models";
import {
  ShippingAgentAttributes,
  ShippingAgentCreationAttributes,
} from "@/interfaces/shipping-agent.interface";

class ShippingAgent
  extends Model<ShippingAgentAttributes, ShippingAgentCreationAttributes>
  implements ShippingAgentAttributes
{
  public id!: string;
  public name!: string;
  public logo?: string | null;

  public contact?: ShippingAgentContact[];

  public isDeleted!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ShippingAgent.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    logo: {
      type: DataTypes.STRING,
      allowNull: true,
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
    modelName: "shipping_agent",
    tableName: "shipping_agents",
    timestamps: true,
    defaultScope: {
      where: { isDeleted: false },
    },
  },
);

export default ShippingAgent;
