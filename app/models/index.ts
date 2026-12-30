import dbSequelize from "@/db-config";
import { cyan, green, magenta, red, yellow } from "colorette";
import ShippingAgent from "./shipping-agent.model";
import ContactType from "./contact-type.models";
import ShippingAgentContact from "./shipping-agent-contact.models";
import ShippingAgentWarehouse from "./shipping-agent-warehouse.models";
import ShipmentType from "./shipment-type.model";
import PackageType from "./package-type.model";
import ShippingAgentWarehousePackageType from "./shipping-agent-warehouse-package-type.model";
import Product from "./product.models";
import ProductCategory from "./product-category.model";
import ProductVariant from "./product-variant.model";
import ProductVariantAttribute from "./product-variant-attribute.model";
import ProductAttribute from "./product-attribute.models";

export const syncDatabase = async () => {
  try {
    await dbSequelize.sync({ alter: true });
    initForeignKey();
    console.log(cyan("💾 Database Sync Successfully!"));
    console.log(
      `${yellow("🕒 Time       :")} ${green(new Date().toLocaleString())}`,
    );
    console.log("===============================================\n");
  } catch (err: any) {
    console.log("\n===============================================");
    console.log(red("❌ Database Sync Failed!"));
    console.log(`${yellow("🧠 Reason     :")} ${magenta(err.message)}`);
    console.log(
      `${yellow("🕒 Time       :")} ${cyan(new Date().toLocaleString())}`,
    );
    console.log("===============================================\n");
    process.exit(1);
  }
};

const initForeignKey = () => {
  ShippingAgent.belongsToMany(ContactType, {
    through: ShippingAgentContact,
    foreignKey: "shippingAgentId",
    otherKey: "contactTypeId",
    as: "contactType",
  });

  ContactType.belongsToMany(ShippingAgent, {
    through: ShippingAgentContact,
    foreignKey: "contactTypeId",
    otherKey: "shippingAgentId",
    as: "shippingAgents",
  });

  ShippingAgent.hasMany(ShippingAgentContact, {
    foreignKey: "shippingAgentId",
    as: "contacts",
  });

  ShippingAgentContact.belongsTo(ShippingAgent, {
    foreignKey: "shippingAgentId",
    as: "shippingAgents",
  });

  ContactType.hasMany(ShippingAgentContact, {
    foreignKey: "contactTypeId",
    as: "contactshippingAgents",
  });

  ShippingAgentContact.belongsTo(ContactType, {
    foreignKey: "contactTypeId",
    as: "contactType",
  });

  ShippingAgent.hasMany(ShippingAgentWarehouse, {
    foreignKey: "shippingAgentId",
    as: "warehouse",
  });

  ShippingAgentWarehouse.belongsTo(ShippingAgent, {
    foreignKey: "shippingAgentId",
    as: "shippingAgent",
  });

  ShipmentType.hasMany(ShippingAgentWarehouse, {
    foreignKey: "shipmentTypeId",
    as: "shippingAgentWarehouse",
  });

  ShippingAgentWarehouse.belongsTo(ShipmentType, {
    foreignKey: "shipmentTypeId",
    as: "shipmentType",
  });

  ShippingAgentWarehouse.belongsToMany(PackageType, {
    through: ShippingAgentWarehousePackageType,
    foreignKey: "warehouseId",
    otherKey: "packageTypeId",
    as: "packageTypes",
  });
  PackageType.belongsToMany(ShippingAgentWarehouse, {
    through: ShippingAgentWarehousePackageType,
    foreignKey: "packageTypeId",
    otherKey: "warehouseId",
    as: "warehouses",
  });

  ShippingAgentWarehouse.hasMany(ShippingAgentWarehousePackageType, {
    foreignKey: "warehouseId",
    as: "warehousePackageTypes",
  });

  ShippingAgentWarehousePackageType.belongsTo(ShippingAgentWarehouse, {
    foreignKey: "warehouseId",
    as: "warehouses",
  });

  PackageType.hasMany(ShippingAgentWarehousePackageType, {
    foreignKey: "packageTypeId",
    as: "warehousePackageTypes",
  });

  ShippingAgentWarehousePackageType.belongsTo(PackageType, {
    foreignKey: "packageTypeId",
    as: "packageTypes",
  });

  Product.belongsTo(ProductCategory, {
    foreignKey: "categoryId",
    as: "category",
  });

  ProductCategory.hasMany(Product, {
    foreignKey: "categoryId",
    as: "products",
  });

  Product.hasMany(ProductVariant, {
    foreignKey: "productId",
    as: "variants",
  });

  ProductVariant.belongsTo(Product, {
    foreignKey: "productId",
    as: "product",
  });

  ProductVariant.hasMany(ProductVariantAttribute, {
    foreignKey: "productVariantId",
    as: "attributes",
  });

  ProductVariantAttribute.belongsTo(ProductVariant, {
    foreignKey: "productVariantId",
    as: "variant",
  });

  ProductAttribute.hasMany(ProductVariantAttribute, {
    foreignKey: "productAttributeId",
    as: "variantAttributes",
  });

  ProductVariantAttribute.belongsTo(ProductAttribute, {
    foreignKey: "productAttributeId",
    as: "attribute",
  });
};
