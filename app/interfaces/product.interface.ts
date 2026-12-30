import {
  BaseAttributes,
  BaseCreationAttributes,
} from "./base-attributes.interface";

export interface ProductAttributes extends BaseAttributes {
  name: string;
  categoryId: string;

  defaultWeight: number | null;
  defaultLength: number | null;
  defaultWidth: number | null;
  defaultHeight: number | null;
}

export type ProductCreationAttributes =
  BaseCreationAttributes<ProductAttributes>;

export type ProductUpdateAttributes =
  Partial<ProductCreationAttributes>;