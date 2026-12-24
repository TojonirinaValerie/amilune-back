import { DataTypes, Model } from "sequelize";
import { dbSequelize } from "@/db-config";
import { ContactTypeEnum } from "@/enum/contact-type.enum";
import {
  ContactTypeAttributes,
  ContactTypeCreationAttributes,
} from "@/interfaces/contact-type.interface";

// Type de contact du transitaire:
// Exemple Facebook: type Texte parceque URL
// Exemple Telephone: type PHONE
class ContactType
  extends Model<ContactTypeAttributes, ContactTypeCreationAttributes>
  implements ContactTypeAttributes
{
  public id!: string;

  public name!: string;
  public type!: ContactTypeEnum;

  public isDeleted!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ContactType.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    type: {
      type: DataTypes.ENUM(...Object.values(ContactTypeEnum)),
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
    modelName: "contact_type",
    tableName: "contact_types",
    timestamps: true,
    defaultScope: {
      where: { isDeleted: false },
    },
  },
);

export default ContactType;
