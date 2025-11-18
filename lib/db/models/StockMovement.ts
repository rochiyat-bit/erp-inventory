import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../sequelize';
import { MOVEMENT_TYPES } from '@/lib/constants';

interface StockMovementAttributes {
  id: string;
  productId: string;
  variantId: string | null;
  warehouseId: string;
  locationId: string | null;
  movementType: string;
  referenceType: string | null;
  referenceId: string | null;
  referenceNumber: string | null;
  quantityBefore: number;
  quantity: number;
  quantityAfter: number;
  unitCost: number;
  totalCost: number;
  batchNumber: string | null;
  serialNumber: string | null;
  movementDate: Date;
  createdBy: string;
  notes: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

interface StockMovementCreationAttributes
  extends Optional<
    StockMovementAttributes,
    | 'id'
    | 'variantId'
    | 'locationId'
    | 'referenceType'
    | 'referenceId'
    | 'referenceNumber'
    | 'batchNumber'
    | 'serialNumber'
    | 'notes'
  > {}

class StockMovement extends Model<StockMovementAttributes, StockMovementCreationAttributes>
  implements StockMovementAttributes {
  public id!: string;
  public productId!: string;
  public variantId!: string | null;
  public warehouseId!: string;
  public locationId!: string | null;
  public movementType!: string;
  public referenceType!: string | null;
  public referenceId!: string | null;
  public referenceNumber!: string | null;
  public quantityBefore!: number;
  public quantity!: number;
  public quantityAfter!: number;
  public unitCost!: number;
  public totalCost!: number;
  public batchNumber!: string | null;
  public serialNumber!: string | null;
  public movementDate!: Date;
  public createdBy!: string;
  public notes!: string | null;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

StockMovement.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    productId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'products',
        key: 'id',
      },
    },
    variantId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'product_variants',
        key: 'id',
      },
    },
    warehouseId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'warehouses',
        key: 'id',
      },
    },
    locationId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    movementType: {
      type: DataTypes.ENUM(...Object.values(MOVEMENT_TYPES)),
      allowNull: false,
    },
    referenceType: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    referenceId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    referenceNumber: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    quantityBefore: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
    },
    quantity: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
    },
    quantityAfter: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
    },
    unitCost: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
    },
    totalCost: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
    },
    batchNumber: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    serialNumber: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    movementDate: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    createdBy: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'stock_movements',
    indexes: [
      { fields: ['productId', 'warehouseId', 'movementDate'] },
      { fields: ['referenceType', 'referenceId'] },
      { fields: ['movementDate'] },
    ],
  }
);

export default StockMovement;
