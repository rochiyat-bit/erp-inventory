import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../sequelize';
import { WAREHOUSE_TYPES, WAREHOUSE_STATUS } from '@/lib/constants';

interface WarehouseAttributes {
  id: string;
  companyId: string;
  code: string;
  name: string;
  address: string | null;
  phone: string | null;
  managerId: string | null;
  type: string;
  capacity: number | null;
  status: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface WarehouseCreationAttributes
  extends Optional<WarehouseAttributes, 'id' | 'address' | 'phone' | 'managerId' | 'capacity'> {}

class Warehouse extends Model<WarehouseAttributes, WarehouseCreationAttributes>
  implements WarehouseAttributes {
  public id!: string;
  public companyId!: string;
  public code!: string;
  public name!: string;
  public address!: string | null;
  public phone!: string | null;
  public managerId!: string | null;
  public type!: string;
  public capacity!: number | null;
  public status!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Warehouse.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    companyId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'companies',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    code: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    phone: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    managerId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'SET NULL',
    },
    type: {
      type: DataTypes.ENUM(...Object.values(WAREHOUSE_TYPES)),
      allowNull: false,
      defaultValue: WAREHOUSE_TYPES.MAIN,
    },
    capacity: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM(...Object.values(WAREHOUSE_STATUS)),
      allowNull: false,
      defaultValue: WAREHOUSE_STATUS.ACTIVE,
    },
  },
  {
    sequelize,
    tableName: 'warehouses',
    indexes: [
      { fields: ['code'] },
      { fields: ['companyId'] },
      { fields: ['status'] },
      { fields: ['type'] },
    ],
  }
);

export default Warehouse;
