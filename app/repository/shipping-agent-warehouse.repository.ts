import { PaginationOptions } from "@/interfaces/pagination";
import {
  ShippingAgentWarehouseCreationAttributes,
  ShippingAgentWarehouseUpdateAttributes,
} from "@/interfaces/shipping-agent-warehouse.interface";
import PackageType from "@/models/package-type.model";
import ShipmentType from "@/models/shipment-type.model";
import ShippingAgentWarehouse from "@/models/shipping-agent-warehouse.models";
import { FindAndCountOptions, Op, Transaction } from "sequelize";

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

    const order: any = [[query.sortBy || "createdAt", query.order || "ASC"]];

    return ShippingAgentWarehouse.findAndCountAll({
      where,
      limit,
      offset,
      order,
    } as FindAndCountOptions);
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
