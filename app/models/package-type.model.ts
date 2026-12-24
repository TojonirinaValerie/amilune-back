import { DataTypes, Model } from "sequelize";
import { dbSequelize } from "@/db-config";
import {
  PackageTypeAttributes,
  PackageTypeCreationAttributes,
} from "@/interfaces/package-type.interface";

// Type de colis
// Exemple Liquide, Normal, Batterie
class PackageType
  extends Model<PackageTypeAttributes, PackageTypeCreationAttributes>
  implements PackageTypeAttributes
{
  public id!: string;
  public name!: string;

  public isDeleted!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

PackageType.init(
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
    modelName: "package_type",
    tableName: "package_types",
    timestamps: true,
    defaultScope: {
      where: { isDeleted: false },
    },
  },
);

export default PackageType;
