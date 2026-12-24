import { DataTypes, Model } from "sequelize";
import { dbSequelize } from "@/db-config";
import {
  ShipmentTypeAttributes,
  ShipmentTypeCreationAttributes,
} from "@/interfaces/shipment-type.interface";

// Mariimte ou Aerien
class ShipmentType
  extends Model<ShipmentTypeAttributes, ShipmentTypeCreationAttributes>
  implements ShipmentTypeAttributes
{
  public id!: string;
  public name!: string;

  public isDeleted!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ShipmentType.init(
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
    modelName: "shipment_type",
    tableName: "shipment_types",
    timestamps: true,
    defaultScope: {
      where: { isDeleted: false },
    },
  },
);

export default ShipmentType;
