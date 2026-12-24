import {
  BaseAttributes,
  BaseCreationAttributes,
} from "./base-attributes.interface";

export interface PackageTypeAttributes extends BaseAttributes {
  name: string;
}

export type PackageTypeCreationAttributes =
  BaseCreationAttributes<PackageTypeAttributes>;

export type PackageTypeUpdateAttributes =
  Partial<PackageTypeCreationAttributes>;