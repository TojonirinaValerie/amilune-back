import { PaginationOptions } from "@/interfaces/pagination";
import {
  ShippingAgentWarehouseCreationAttributes,
  ShippingAgentWarehouseUpdateAttributes,
} from "@/interfaces/shipping-agent-warehouse.interface";
import PackageType from "@/models/package-type.model";
import ShipmentType from "@/models/shipment-type.model";
import ShippingAgentWarehousePackageType from "@/models/shipping-agent-warehouse-package-type.model";
import ShippingAgentWarehouse from "@/models/shipping-agent-warehouse.models";
import {
  FindAndCountOptions,
  FindOptions,
  Includeable,
  Op,
  Order,
  Transaction,
} from "sequelize";

class ShippingAgentWarehouseRepository {
  async findAll(
    query: PaginationOptions & {
      shippingAgentId?: string;
      shipmentTypeId?: string;
      isExpress?: boolean;
    },
  ) {
    const { page, limit, search, shippingAgentId, shipmentTypeId, isExpress } =
      query;

    const offset = (page - 1) * limit;

    const where: any = {};

    if (search) {
      where.address = {
        [Op.iLike]: `%${search}%`,
      };
    }

    if (shippingAgentId) {
      where.shippingAgentId = shippingAgentId;
    }

    if (shipmentTypeId) {
      where.shipmentTypeId = shipmentTypeId;
    }

    if (isExpress !== undefined) {
      where.isExpress = isExpress;
    }

    const order: Order = [
      [query.sortBy || "createdAt", query.order || "ASC"],
      [{ model: PackageType, as: "packageTypes" }, "name", "ASC"],
    ];
    const include: Includeable | Includeable[] | undefined = [
      { model: ShipmentType, as: "shipmentType" },
      {
        model: PackageType,
        as: "packageTypes",
        required: false,
        through: {
          attributes: [],
          where: {
            isDeleted: false,
          },
        },
      },
    ];
    return ShippingAgentWarehouse.findAndCountAll({
      where,
      limit,
      offset,
      order,
      include,
      distinct: true,
    } as FindAndCountOptions);
  }

  async findAlls(
    query: PaginationOptions & {
      shippingAgentId?: string;
      shipmentTypeId?: string;
      isExpress?: boolean;
    },
  ) {
    const { search, shippingAgentId, shipmentTypeId, isExpress } =
      query;

    const where: any = {};

    if (search) {
      where.address = {
        [Op.iLike]: `%${search}%`,
      };
    }

    if (shippingAgentId) {
      where.shippingAgentId = shippingAgentId;
    }

    if (shipmentTypeId) {
      where.shipmentTypeId = shipmentTypeId;
    }

    if (isExpress !== undefined) {
      where.isExpress = isExpress;
    }

    const order: Order = [
      ["name", query.order || "ASC"],
      ["address", query.order || "ASC"],
      [{ model: PackageType, as: "packageTypes" }, "name", "ASC"],
    ];
    const include: Includeable | Includeable[] | undefined = [
      { model: ShipmentType, as: "shipmentType" },
      {
        model: PackageType,
        as: "packageTypes",
        required: false,
        through: {
          attributes: [],
          where: {
            isDeleted: false,
          },
        },
      },
    ];
    return ShippingAgentWarehouse.findAll({
      where,
      order,
      include,
      distinct: true,
    } as FindOptions);
  }

  async findById(id: string): Promise<ShippingAgentWarehouse | null> {
    return ShippingAgentWarehouse.findByPk(id, {
      include: [
        {
          model: PackageType,
          as: "packageTypes",
          required: false,
          where: {
            isDeleted: false,
          },
          through: {
            attributes: [],
            where: {
              isDeleted: false,
            },
          },
        },
        { model: ShipmentType, as: "shipmentType", required: false },
      ],
    });
  }

  async findByAddress(address: string): Promise<ShippingAgentWarehouse | null> {
    return ShippingAgentWarehouse.findOne({
      where: { address: address },
    });
  }

  async findOne(query: {
    id?: string;
    address?: string;
    shippingAgentId?: string;
    shipmentTypeId?: string;
    isExpress?: boolean;
  }): Promise<ShippingAgentWarehouse | null> {
    const where: any = {};

    if (query.id) {
      where.id = query.id;
    }

    if (query.address) {
      where.address = query.address;
    }

    if (query.shippingAgentId) {
      where.shippingAgentId = query.shippingAgentId;
    }

    if (query.shipmentTypeId) {
      where.shipmentTypeId = query.shipmentTypeId;
    }

    if (query.isExpress !== undefined) {
      where.isExpress = query.isExpress;
    }

    return ShippingAgentWarehouse.findOne({
      where,
    });
  }

  async create(
    data: ShippingAgentWarehouseCreationAttributes,
    option?: { transaction: Transaction },
  ): Promise<ShippingAgentWarehouse> {
    return ShippingAgentWarehouse.create(data, option);
  }

  async update(
    id: string,
    data: ShippingAgentWarehouseUpdateAttributes,
  ): Promise<ShippingAgentWarehouse | null> {
    const warehouse = await ShippingAgentWarehouse.findByPk(id);

    if (!warehouse) return null;

    return warehouse.update(data);
  }

  async softDelete(id: string): Promise<ShippingAgentWarehouse | null> {
    const warehouse = await ShippingAgentWarehouse.findByPk(id);

    if (!warehouse) return null;

    await warehouse.update({ isDeleted: true });

    return warehouse;
  }

  async delete(id: string): Promise<ShippingAgentWarehouse | null> {
    // Unscoped permet de retrouver également les éléments supprimés
    const warehouse = await ShippingAgentWarehouse.unscoped().findByPk(id);

    if (!warehouse) return null;

    await warehouse.destroy();

    return warehouse;
  }
}

export default new ShippingAgentWarehouseRepository();
