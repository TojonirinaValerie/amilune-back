import { DataTypes, Model } from "sequelize";
import { dbSequelize } from "@/db-config";
import ProductVariant from "./product-variant.model";
import {
  ProductVariantAttributeAttributes,
  ProductVariantAttributeCreationAttributes,
} from "@/interfaces/product-variant-attribute.interface";
import ProductAttribute from "./product-attribute.models";

class ProductVariantAttribute
  extends Model<
    ProductVariantAttributeAttributes,
    ProductVariantAttributeCreationAttributes
  >
  implements ProductVariantAttributeAttributes
{
  public id!: string;

  public productVariantId!: string;
  public productAttributeId!: string;

  public value!: string;

  public isDeleted!: boolean;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ProductVariantAttribute.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    productVariantId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: ProductVariant, key: "id" },
      unique: "unique_variant_attribute",
    },

    productAttributeId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: ProductAttribute, key: "id" },
      unique: "unique_variant_attribute",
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
    modelName: "product_variant_attribute",
    tableName: "product_variant_attributes",
    timestamps: true,
    defaultScope: {
      where: { isDeleted: false },
    },
  },
);

export default ProductVariantAttribute;
