import {
  BaseAttributes,
  BaseCreationAttributes,
} from "./base-attributes.interface";

export interface ProductVariantAttributeAttributes extends BaseAttributes {
  productVariantId: string;
  productAttributeId: string;
  value: string;
}

export type ProductVariantAttributeCreationAttributes =
  BaseCreationAttributes<ProductVariantAttributeAttributes>;

export type ProductVariantAttributeUpdateAttributes =
  Partial<ProductVariantAttributeCreationAttributes>;
