import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../sequelize';
import { UNIT_TYPES } from '@/lib/constants';

interface UnitAttributes {
  id: string;
  name: string;
  symbol: string;
  type: string;
  baseUnitId: string | null;
  conversionFactor: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface UnitCreationAttributes
  extends Optional<UnitAttributes, 'id' | 'baseUnitId' | 'conversionFactor'> {}

class Unit extends Model<UnitAttributes, UnitCreationAttributes> implements UnitAttributes {
  public id!: string;
  public name!: string;
  public symbol!: string;
  public type!: string;
  public baseUnitId!: string | null;
  public conversionFactor!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Unit.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    symbol: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM(...Object.values(UNIT_TYPES)),
      allowNull: false,
      defaultValue: UNIT_TYPES.BASE,
    },
    baseUnitId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'units',
        key: 'id',
      },
      onDelete: 'SET NULL',
    },
    conversionFactor: {
      type: DataTypes.DECIMAL(15, 6),
      allowNull: false,
      defaultValue: 1.0,
    },
  },
  {
    sequelize,
    tableName: 'units',
    indexes: [{ fields: ['type'] }, { fields: ['baseUnitId'] }],
  }
);

export default Unit;
