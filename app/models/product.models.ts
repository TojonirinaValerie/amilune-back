import { DataTypes, Model } from "sequelize";
import { dbSequelize } from "@/db-config";
import {
  ProductAttributes,
  ProductCreationAttributes,
} from "@/interfaces/product.interface";

class Product
  extends Model<ProductAttributes, ProductCreationAttributes>
  implements ProductAttributes
{
  public id!: string;

  public name!: string;
  public categoryId!: string;

  public defaultWeight!: number | null;
  public defaultLength!: number | null;
  public defaultWidth!: number | null;
  public defaultHeight!: number | null;

  public isDeleted!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Product.init(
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
    categoryId: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    defaultWeight: {
      type: DataTypes.DECIMAL(10, 3),
      allowNull: true,
    },
    defaultLength: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    defaultWidth: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    defaultHeight: {
      type: DataTypes.DECIMAL(10, 2),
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
    modelName: "product",
    tableName: "products",
    timestamps: true,
    defaultScope: {
      where: { isDeleted: false },
    },
  },
);

export default Product;
