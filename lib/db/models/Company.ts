import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../sequelize';
import { COMPANY_STATUS } from '@/lib/constants';

interface CompanyAttributes {
  id: string;
  name: string;
  code: string;
  address: string | null;
  phone: string | null;
  email: string | null;
  taxId: string | null;
  logo: string | null;
  settings: object | null;
  status: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface CompanyCreationAttributes
  extends Optional<CompanyAttributes, 'id' | 'address' | 'phone' | 'email' | 'taxId' | 'logo' | 'settings'> {}

class Company extends Model<CompanyAttributes, CompanyCreationAttributes> implements CompanyAttributes {
  public id!: string;
  public name!: string;
  public code!: string;
  public address!: string | null;
  public phone!: string | null;
  public email!: string | null;
  public taxId!: string | null;
  public logo!: string | null;
  public settings!: object | null;
  public status!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Company.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
    },
    code: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    phone: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: true,
      validate: {
        isEmail: true,
      },
    },
    taxId: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    logo: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    settings: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: {},
    },
    status: {
      type: DataTypes.ENUM(...Object.values(COMPANY_STATUS)),
      allowNull: false,
      defaultValue: COMPANY_STATUS.ACTIVE,
    },
  },
  {
    sequelize,
    tableName: 'companies',
    indexes: [{ fields: ['code'] }, { fields: ['status'] }],
  }
);

export default Company;
