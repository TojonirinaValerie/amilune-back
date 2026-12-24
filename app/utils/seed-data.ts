import { ContactTypeEnum } from "@/enum/contact-type.enum";
import { ContactTypeCreationAttributes } from "@/interfaces/contact-type.interface";
import { PackageTypeCreationAttributes } from "@/interfaces/package-type.interface";

export const contactTypeSeedData: ContactTypeCreationAttributes[] = [
  {
    name: "Téléphone",
    type: ContactTypeEnum.PHONE,
  },
  {
    name: "Email",
    type: ContactTypeEnum.TEXT,
  },
  {
    name: "Facebook",
    type: ContactTypeEnum.TEXT,
  },
  {
    name: "WhatsApp",
    type: ContactTypeEnum.PHONE,
  },
  {
    name: "Telegram",
    type: ContactTypeEnum.TEXT,
  },
  {
    name: "Site web",
    type: ContactTypeEnum.TEXT,
  },
];

export const packageTypeSeedData: PackageTypeCreationAttributes[] = [
  {
    name: "Normal",
  },
  {
    name: "Liquide",
  },
  {
    name: "Poudre",
  },
  {
    name: "Batterie",
  },
  {
    name: "Sensible",
  },
];

export const shipmentTypeSeedData = [
  {
    name: "Maritime",
  },
  {
    name: "Aérien",
  },
];
