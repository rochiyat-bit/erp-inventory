import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../sequelize';

interface StockAttributes {
  id: string;
  productId: string;
  variantId: string | null;
  warehouseId: string;
  locationId: string | null;
  quantity: number;
  reservedQuantity: number;
  availableQuantity: number;
  lastStockTakeAt: Date | null;
  lastMovementAt: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}

interface StockCreationAttributes
  extends Optional<
    StockAttributes,
    'id' | 'variantId' | 'locationId' | 'quantity' | 'reservedQuantity' | 'lastStockTakeAt' | 'lastMovementAt'
  > {}

class Stock extends Model<StockAttributes, StockCreationAttributes> implements StockAttributes {
  public id!: string;
  public productId!: string;
  public variantId!: string | null;
  public warehouseId!: string;
  public locationId!: string | null;
  public quantity!: number;
  public reservedQuantity!: number;
  public availableQuantity!: number;
  public lastStockTakeAt!: Date | null;
  public lastMovementAt!: Date | null;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Stock.init(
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
      onDelete: 'CASCADE',
    },
    variantId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'product_variants',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    warehouseId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'warehouses',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    locationId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'warehouse_locations',
        key: 'id',
      },
      onDelete: 'SET NULL',
    },
    quantity: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
      defaultValue: 0,
    },
    reservedQuantity: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
      defaultValue: 0,
    },
    availableQuantity: {
      type: DataTypes.VIRTUAL,
      get() {
        return this.quantity - this.reservedQuantity;
      },
    },
    lastStockTakeAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    lastMovementAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'stock',
    indexes: [
      { fields: ['productId', 'warehouseId'] },
      { fields: ['warehouseId'] },
      { unique: true, fields: ['productId', 'variantId', 'warehouseId', 'locationId'] },
    ],
  }
);

export default Stock;
