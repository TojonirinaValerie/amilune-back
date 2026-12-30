import {
  BaseAttributes,
  BaseCreationAttributes,
} from "./base-attributes.interface";

export interface ProductVariantAttributes extends BaseAttributes {
  productId: string;
  name: string;
  price: number;
  currency: string;

  weight: number | null;
  length: number | null;
  width: number | null;
  height: number | null;

  isDefault: boolean;
}

export type ProductVariantCreationAttributes =
  BaseCreationAttributes<ProductVariantAttributes>;

export type ProductVariantUpdateAttributes =
  Partial<ProductVariantCreationAttributes>;
