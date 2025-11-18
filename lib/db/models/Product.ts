import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../sequelize';
import { PRODUCT_TYPES } from '@/lib/constants';

interface ProductAttributes {
  id: string;
  sku: string;
  barcode: string | null;
  name: string;
  description: string | null;
  categoryId: string;
  baseUnitId: string;
  type: string;
  costPrice: number;
  sellingPrice: number;
  minStock: number;
  maxStock: number;
  reorderPoint: number;
  reorderQuantity: number;
  leadTimeDays: number;
  weight: number | null;
  dimensions: object | null;
  imageUrl: string | null;
  tags: string[];
  attributes: object | null;
  isActive: boolean;
  isBatchTracked: boolean;
  isSerialTracked: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface ProductCreationAttributes
  extends Optional<
    ProductAttributes,
    | 'id'
    | 'barcode'
    | 'description'
    | 'costPrice'
    | 'sellingPrice'
    | 'minStock'
    | 'maxStock'
    | 'reorderPoint'
    | 'reorderQuantity'
    | 'leadTimeDays'
    | 'weight'
    | 'dimensions'
    | 'imageUrl'
    | 'tags'
    | 'attributes'
    | 'isActive'
    | 'isBatchTracked'
    | 'isSerialTracked'
  > {}

class Product extends Model<ProductAttributes, ProductCreationAttributes> implements ProductAttributes {
  public id!: string;
  public sku!: string;
  public barcode!: string | null;
  public name!: string;
  public description!: string | null;
  public categoryId!: string;
  public baseUnitId!: string;
  public type!: string;
  public costPrice!: number;
  public sellingPrice!: number;
  public minStock!: number;
  public maxStock!: number;
  public reorderPoint!: number;
  public reorderQuantity!: number;
  public leadTimeDays!: number;
  public weight!: number | null;
  public dimensions!: object | null;
  public imageUrl!: string | null;
  public tags!: string[];
  public attributes!: object | null;
  public isActive!: boolean;
  public isBatchTracked!: boolean;
  public isSerialTracked!: boolean;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Product.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    sku: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    barcode: {
      type: DataTypes.STRING(100),
      allowNull: true,
      unique: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    categoryId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'categories',
        key: 'id',
      },
      onDelete: 'RESTRICT',
    },
    baseUnitId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'units',
        key: 'id',
      },
      onDelete: 'RESTRICT',
    },
    type: {
      type: DataTypes.ENUM(...Object.values(PRODUCT_TYPES)),
      allowNull: false,
      defaultValue: PRODUCT_TYPES.FINISHED_GOODS,
    },
    costPrice: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
      defaultValue: 0,
    },
    sellingPrice: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
      defaultValue: 0,
    },
    minStock: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    maxStock: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    reorderPoint: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    reorderQuantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    leadTimeDays: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    weight: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    dimensions: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    imageUrl: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    tags: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: false,
      defaultValue: [],
    },
    attributes: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    isBatchTracked: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    isSerialTracked: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    sequelize,
    tableName: 'products',
    indexes: [
      { fields: ['sku'] },
      { fields: ['barcode'] },
      { fields: ['categoryId'] },
      { fields: ['type'] },
      { fields: ['isActive'] },
    ],
  }
);

export default Product;
