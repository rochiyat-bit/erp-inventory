import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../sequelize';
import { CATEGORY_STATUS } from '@/lib/constants';

interface CategoryAttributes {
  id: string;
  parentId: string | null;
  name: string;
  code: string;
  description: string | null;
  level: number;
  path: string | null;
  imageUrl: string | null;
  status: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface CategoryCreationAttributes
  extends Optional<CategoryAttributes, 'id' | 'parentId' | 'description' | 'path' | 'imageUrl'> {}

class Category extends Model<CategoryAttributes, CategoryCreationAttributes>
  implements CategoryAttributes {
  public id!: string;
  public parentId!: string | null;
  public name!: string;
  public code!: string;
  public description!: string | null;
  public level!: number;
  public path!: string | null;
  public imageUrl!: string | null;
  public status!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Category.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    parentId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'categories',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    code: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    level: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    path: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    imageUrl: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM(...Object.values(CATEGORY_STATUS)),
      allowNull: false,
      defaultValue: CATEGORY_STATUS.ACTIVE,
    },
  },
  {
    sequelize,
    tableName: 'categories',
    indexes: [{ fields: ['code'] }, { fields: ['parentId'] }, { fields: ['status'] }],
  }
);

export default Category;
