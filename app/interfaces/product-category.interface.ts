
import {
  BaseAttributes,
  BaseCreationAttributes,
} from "./base-attributes.interface";

export interface ProductCategoryAttributes extends BaseAttributes {
  name: string;
  description?: string | null;
}

export type ProductCategoryCreationAttributes =
  BaseCreationAttributes<ProductCategoryAttributes>;

export type ProductCategoryUpdateAttributes =
  Partial<ProductCategoryCreationAttributes>;
