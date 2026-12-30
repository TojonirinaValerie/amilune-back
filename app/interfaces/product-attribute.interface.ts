import {
  BaseAttributes,
  BaseCreationAttributes,
} from "./base-attributes.interface";

export interface ProductAttributeAttributes extends BaseAttributes {
  name: string;
  description?: string | null;
}

export type ProductAttributeCreationAttributes =
  BaseCreationAttributes<ProductAttributeAttributes>;

export type ProductAttributeUpdateAttributes =
  Partial<ProductAttributeCreationAttributes>;
