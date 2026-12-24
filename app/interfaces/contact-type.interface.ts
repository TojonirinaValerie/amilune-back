import {
  BaseAttributes,
  BaseCreationAttributes,
} from "./base-attributes.interface";
import { ContactTypeEnum } from "@/enum/contact-type.enum";

export interface ContactTypeAttributes extends BaseAttributes {
  name: string;
  type: ContactTypeEnum;
}

export type ContactTypeCreationAttributes =
  BaseCreationAttributes<ContactTypeAttributes>;

export type ContactTypeUpdateAttributes =
  Partial<ContactTypeCreationAttributes>;
