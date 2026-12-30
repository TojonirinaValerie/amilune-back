import dbSequelize from "@/db-config";
import contactTypeService from "../contact-type.service";
import {
  contactTypeSeedData,
  packageTypeSeedData,
  productAttributeSeed,
  productCategorySeedData,
  shipmentTypeSeedData,
} from "@/utils/seed-data";
import packageTypeService from "../package-type.service";
import shipmentTypeService from "../shipment-type.service";
import productCategoryService from "../product-category.service";
import productAttributeService from "../product-attribute.service";

class SeedService {
  async run() {
    const t = await dbSequelize.transaction();
    try {
      await t.commit();
    } catch (e) {
      await t.rollback();
      throw e;
    }
  }

  async generateData() {
    const t = await dbSequelize.transaction();

    try {
      await contactTypeService.seed(contactTypeSeedData, t);
      await packageTypeService.seed(packageTypeSeedData, t);
      await shipmentTypeService.seed(shipmentTypeSeedData, t);
      await productCategoryService.seed(productCategorySeedData, t);
      await productAttributeService.seed(productAttributeSeed, t);
      await t.commit();
    } catch (e) {
      await t.rollback();
      throw e;
    }
  }

  async clearData() {
    const t = await dbSequelize.transaction();

    try {
      const tables = await dbSequelize.getQueryInterface().showAllTables({
        transaction: t,
      });
      //   console.log(tables);
      const tableNames = tables
        .map((table: any) =>
          typeof table === "string" ? table : table.tableName,
        )
        .filter((name) => name !== "SequelizeMeta");

      if (tableNames.length > 0) {
        const quotedTables = tableNames
          .map((name) => `"${name.replace(/"/g, '""')}"`)
          .join(", ");

        await dbSequelize.query(`TRUNCATE TABLE ${quotedTables} CASCADE;`, {
          transaction: t,
        });
      }

      await t.commit();
    } catch (e) {
      await t.rollback();
      throw e;
    }
  }
}

export default new SeedService();
