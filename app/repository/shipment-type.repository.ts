
import { PaginationOptions } from "@/interfaces/pagination";
import {
  ShipmentTypeCreationAttributes,
  ShipmentTypeUpdateAttributes,
} from "@/interfaces/shipment-type.interface";
import { FindAndCountOptions, Op } from "sequelize";
import ShipmentType from "@/models/shipment-type.model";

class ShipmentTypeRepository {
  async findAll(query: PaginationOptions) {
    const { page, limit, search } = query;
    const offset: number = (page - 1) * limit;
    const order: any = [
      [query.sortBy || "createdAt", query.order || "ASC"],
    ];

    const where = search
      ? {
          name: {
            [Op.iLike]: `%${search}%`,
          },
        }
      : {};

    return ShipmentType.findAndCountAll({
      where,
      limit,
      offset,
      order,
    } as FindAndCountOptions);
  }

  async findById(id: string): Promise<ShipmentType | null> {
    return ShipmentType.findByPk(id);
  }

  async findByName(name: string): Promise<ShipmentType | null> {
    return ShipmentType.findOne({
      where: { name },
    });
  }

  async create(
    data: ShipmentTypeCreationAttributes,
  ): Promise<ShipmentType> {
    return ShipmentType.create(data);
  }

  async update(
    id: string,
    data: ShipmentTypeUpdateAttributes,
  ): Promise<ShipmentType | null> {
    const shipmentType = await ShipmentType.findByPk(id);

    if (!shipmentType) return null;

    return shipmentType.update(data);
  }

  async softDelete(id: string): Promise<ShipmentType | null> {
    const shipmentType = await ShipmentType.findByPk(id);

    if (!shipmentType) return null;

    await shipmentType.update({ isDeleted: true });

    return shipmentType;
  }

  async delete(id: string): Promise<ShipmentType | null> {
    const shipmentType = await ShipmentType.findByPk(id);

    if (!shipmentType) return null;

    await shipmentType.destroy();

    return shipmentType;
  }
}

export default new ShipmentTypeRepository();
