import { Optional } from "sequelize";

export interface BaseAttributes {
  id: string;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type BaseCreationAttributes<T extends BaseAttributes> =
  Optional<T, keyof BaseAttributes>;