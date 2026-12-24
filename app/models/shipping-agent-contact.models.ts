import { DataTypes, Model } from "sequelize";
import { dbSequelize } from "@/db-config";
import ContactType from "./contact-type.models";
import ShippingAgent from "./shipping-agent.model";
import {
  ShippingAgentContactAttributes,
  ShippingAgentContactCreationAttributes,
} from "@/interfaces/shipping-agent-contact.interface";

class ShippingAgentContact
  extends Model<
    ShippingAgentContactAttributes,
    ShippingAgentContactCreationAttributes
  >
  implements ShippingAgentContactAttributes
{
  public id!: string;
  public contactTypeId!: string;
  public shippingAgentId!: string;
  public value!: string;

  // public contact!: Conta;
  public isDeleted!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ShippingAgentContact.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    contactTypeId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: ContactType, key: "id" },
    },
    shippingAgentId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: ShippingAgent, key: "id" },
    },
    value: {
      type: DataTypes.STRING,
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
    modelName: "shipping_agent_contact",
    tableName: "shipping_agent_contacts",
    timestamps: true,
    defaultScope: {
      where: { isDeleted: false },
    },
  },
);

export default ShippingAgentContact;
