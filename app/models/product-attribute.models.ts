import { DataTypes, Model } from "sequelize";
import { dbSequelize } from "@/db-config";
import {
  ProductAttributeAttributes,
  ProductAttributeCreationAttributes,
} from "@/interfaces/product-attribute.interface";

class ProductAttribute
  extends Model<ProductAttributeAttributes, ProductAttributeCreationAttributes>
  implements ProductAttributeAttributes
{
  public id!: string;

  public name!: string;
  public description!: string | null;

  public isDeleted!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ProductAttribute.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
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
    modelName: "product_attribute",
    tableName: "product_attributes",
    timestamps: true,
    defaultScope: {
      where: {
        isDeleted: false,
      },
    },
  },
);

export default ProductAttribute;
