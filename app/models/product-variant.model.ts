import { DataTypes, Model } from "sequelize";

import { dbSequelize } from "@/db-config";

import {
  ProductVariantAttributes,
  ProductVariantCreationAttributes,
} from "@/interfaces/product-variant.interface";
import Product from "./product.models";

class ProductVariant
  extends Model<ProductVariantAttributes, ProductVariantCreationAttributes>
  implements ProductVariantAttributes
{
  public id!: string;

  public productId!: string;

  public name!: string;
  public price!: number;
  public currency!: string;

  public weight!: number | null;
  public length!: number | null;
  public width!: number | null;
  public height!: number | null;

  public isDefault!: boolean;

  public isDeleted!: boolean;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ProductVariant.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    productId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: Product,
        key: "id",
      },
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    price: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
    },

    currency: {
      type: DataTypes.STRING(3),
      allowNull: false,
    },

    weight: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },

    length: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },

    width: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },

    height: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },

    isDefault: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      allowNull: false,
    },

    isDeleted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      allowNull: false,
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
    modelName: "product_variant",
    tableName: "product_variants",
    timestamps: true,
    defaultScope: {
      where: { isDeleted: false },
    },
    indexes: [
      {
        name: "unique_default_variant_per_product",
        unique: true,
        fields: ["productId"],
        where: {
          isDefault: true,
          isDeleted: false,
        },
      },
    ],
  },
);

export default ProductVariant;
