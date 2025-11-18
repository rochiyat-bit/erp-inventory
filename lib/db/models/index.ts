/**
 * Database Models Index
 * This file imports all models and sets up associations between them
 */

import sequelize from '../sequelize';

// Import existing models
import User from './User';
import Company from './Company';
import Warehouse from './Warehouse';
import Category from './Category';
import Unit from './Unit';
import Product from './Product';
import Stock from './Stock';
import StockMovement from './StockMovement';

// Import Sequelize for creating inline models (for remaining tables)
import { DataTypes } from 'sequelize';

// Define remaining models inline for efficiency
// You can later extract these to separate files as the project grows

// Warehouse Locations
const WarehouseLocation = sequelize.define('warehouse_location', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  warehouseId: { type: DataTypes.UUID, allowNull: false },
  code: { type: DataTypes.STRING(50), allowNull: false },
  name: { type: DataTypes.STRING(255), allowNull: false },
  zone: { type: DataTypes.STRING(50), allowNull: true },
  aisle: { type: DataTypes.STRING(50), allowNull: true },
  rack: { type: DataTypes.STRING(50), allowNull: true },
  shelf: { type: DataTypes.STRING(50), allowNull: true },
  bin: { type: DataTypes.STRING(50), allowNull: true },
  capacity: { type: DataTypes.DECIMAL(15, 2), allowNull: true },
  status: { type: DataTypes.ENUM('available', 'full', 'reserved', 'blocked'), defaultValue: 'available' },
});

// Product Variants
const ProductVariant = sequelize.define('product_variant', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  productId: { type: DataTypes.UUID, allowNull: false },
  sku: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  barcode: { type: DataTypes.STRING(100), allowNull: true, unique: true },
  variantName: { type: DataTypes.STRING(255), allowNull: false },
  attributes: { type: DataTypes.JSONB, allowNull: true },
  costPrice: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
  sellingPrice: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
  isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
});

// Stock Batches
const StockBatch = sequelize.define('stock_batch', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  stockId: { type: DataTypes.UUID, allowNull: false },
  batchNumber: { type: DataTypes.STRING(100), allowNull: false },
  manufactureDate: { type: DataTypes.DATE, allowNull: true },
  expiryDate: { type: DataTypes.DATE, allowNull: true },
  quantity: { type: DataTypes.DECIMAL(15, 2), allowNull: false },
  status: { type: DataTypes.ENUM('active', 'quarantine', 'expired', 'depleted'), defaultValue: 'active' },
});

// Stock Serials
const StockSerial = sequelize.define('stock_serial', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  stockId: { type: DataTypes.UUID, allowNull: false },
  serialNumber: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  status: { type: DataTypes.ENUM('available', 'reserved', 'sold', 'defective'), defaultValue: 'available' },
});

// Suppliers
const Supplier = sequelize.define('supplier', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  code: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  name: { type: DataTypes.STRING(255), allowNull: false },
  contactPerson: { type: DataTypes.STRING(255), allowNull: true },
  email: { type: DataTypes.STRING(255), allowNull: true },
  phone: { type: DataTypes.STRING(50), allowNull: true },
  address: { type: DataTypes.TEXT, allowNull: true },
  city: { type: DataTypes.STRING(100), allowNull: true },
  country: { type: DataTypes.STRING(100), allowNull: true },
  taxId: { type: DataTypes.STRING(100), allowNull: true },
  paymentTerms: { type: DataTypes.STRING(255), allowNull: true },
  creditLimit: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
  rating: { type: DataTypes.INTEGER, allowNull: true },
  status: { type: DataTypes.ENUM('active', 'inactive', 'blacklisted'), defaultValue: 'active' },
  notes: { type: DataTypes.TEXT, allowNull: true },
});

// Customers
const Customer = sequelize.define('customer', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  code: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  name: { type: DataTypes.STRING(255), allowNull: false },
  contactPerson: { type: DataTypes.STRING(255), allowNull: true },
  email: { type: DataTypes.STRING(255), allowNull: true },
  phone: { type: DataTypes.STRING(50), allowNull: true },
  address: { type: DataTypes.TEXT, allowNull: true },
  city: { type: DataTypes.STRING(100), allowNull: true },
  country: { type: DataTypes.STRING(100), allowNull: true },
  taxId: { type: DataTypes.STRING(100), allowNull: true },
  paymentTerms: { type: DataTypes.STRING(255), allowNull: true },
  creditLimit: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
  priceLevel: { type: DataTypes.ENUM('retail', 'wholesale', 'distributor'), defaultValue: 'retail' },
  status: { type: DataTypes.ENUM('active', 'inactive'), defaultValue: 'active' },
  notes: { type: DataTypes.TEXT, allowNull: true },
});

// Purchase Orders
const PurchaseOrder = sequelize.define('purchase_order', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  poNumber: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  supplierId: { type: DataTypes.UUID, allowNull: false },
  warehouseId: { type: DataTypes.UUID, allowNull: false },
  orderDate: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  expectedDate: { type: DataTypes.DATE, allowNull: true },
  status: {
    type: DataTypes.ENUM('draft', 'pending', 'approved', 'partially_received', 'received', 'cancelled'),
    defaultValue: 'draft',
  },
  subtotal: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
  taxAmount: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
  shippingCost: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
  discountAmount: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
  totalAmount: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
  paymentStatus: { type: DataTypes.ENUM('unpaid', 'partial', 'paid'), defaultValue: 'unpaid' },
  notes: { type: DataTypes.TEXT, allowNull: true },
  createdBy: { type: DataTypes.UUID, allowNull: false },
  approvedBy: { type: DataTypes.UUID, allowNull: true },
  approvedAt: { type: DataTypes.DATE, allowNull: true },
});

// Purchase Order Items
const PurchaseOrderItem = sequelize.define('purchase_order_item', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  purchaseOrderId: { type: DataTypes.UUID, allowNull: false },
  productId: { type: DataTypes.UUID, allowNull: false },
  variantId: { type: DataTypes.UUID, allowNull: true },
  quantity: { type: DataTypes.DECIMAL(15, 2), allowNull: false },
  receivedQuantity: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
  unitPrice: { type: DataTypes.DECIMAL(15, 2), allowNull: false },
  taxRate: { type: DataTypes.DECIMAL(5, 2), defaultValue: 0 },
  discountPercent: { type: DataTypes.DECIMAL(5, 2), defaultValue: 0 },
  totalPrice: { type: DataTypes.DECIMAL(15, 2), allowNull: false },
  notes: { type: DataTypes.TEXT, allowNull: true },
});

// Sales Orders
const SalesOrder = sequelize.define('sales_order', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  soNumber: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  customerId: { type: DataTypes.UUID, allowNull: false },
  warehouseId: { type: DataTypes.UUID, allowNull: false },
  orderDate: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  requiredDate: { type: DataTypes.DATE, allowNull: true },
  status: {
    type: DataTypes.ENUM(
      'draft',
      'pending',
      'approved',
      'processing',
      'partially_fulfilled',
      'fulfilled',
      'cancelled'
    ),
    defaultValue: 'draft',
  },
  subtotal: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
  taxAmount: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
  shippingCost: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
  discountAmount: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
  totalAmount: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
  paymentStatus: { type: DataTypes.ENUM('unpaid', 'partial', 'paid'), defaultValue: 'unpaid' },
  notes: { type: DataTypes.TEXT, allowNull: true },
  createdBy: { type: DataTypes.UUID, allowNull: false },
  approvedBy: { type: DataTypes.UUID, allowNull: true },
  approvedAt: { type: DataTypes.DATE, allowNull: true },
});

// Sales Order Items
const SalesOrderItem = sequelize.define('sales_order_item', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  salesOrderId: { type: DataTypes.UUID, allowNull: false },
  productId: { type: DataTypes.UUID, allowNull: false },
  variantId: { type: DataTypes.UUID, allowNull: true },
  quantity: { type: DataTypes.DECIMAL(15, 2), allowNull: false },
  fulfilledQuantity: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
  unitPrice: { type: DataTypes.DECIMAL(15, 2), allowNull: false },
  taxRate: { type: DataTypes.DECIMAL(5, 2), defaultValue: 0 },
  discountPercent: { type: DataTypes.DECIMAL(5, 2), defaultValue: 0 },
  totalPrice: { type: DataTypes.DECIMAL(15, 2), allowNull: false },
  notes: { type: DataTypes.TEXT, allowNull: true },
});

// Stock Transfers
const StockTransfer = sequelize.define('stock_transfer', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  transferNumber: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  fromWarehouseId: { type: DataTypes.UUID, allowNull: false },
  toWarehouseId: { type: DataTypes.UUID, allowNull: false },
  transferDate: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  expectedDate: { type: DataTypes.DATE, allowNull: true },
  status: { type: DataTypes.ENUM('draft', 'pending', 'in_transit', 'completed', 'cancelled'), defaultValue: 'draft' },
  notes: { type: DataTypes.TEXT, allowNull: true },
  requestedBy: { type: DataTypes.UUID, allowNull: false },
  approvedBy: { type: DataTypes.UUID, allowNull: true },
});

// Stock Transfer Items
const StockTransferItem = sequelize.define('stock_transfer_item', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  stockTransferId: { type: DataTypes.UUID, allowNull: false },
  productId: { type: DataTypes.UUID, allowNull: false },
  variantId: { type: DataTypes.UUID, allowNull: true },
  quantity: { type: DataTypes.DECIMAL(15, 2), allowNull: false },
  receivedQuantity: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
  condition: { type: DataTypes.ENUM('good', 'damaged'), defaultValue: 'good' },
  notes: { type: DataTypes.TEXT, allowNull: true },
});

// Stock Adjustments
const StockAdjustment = sequelize.define('stock_adjustment', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  adjustmentNumber: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  warehouseId: { type: DataTypes.UUID, allowNull: false },
  adjustmentDate: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  type: {
    type: DataTypes.ENUM('physical_count', 'damage', 'loss', 'found', 'correction', 'write_off'),
    allowNull: false,
  },
  reason: { type: DataTypes.STRING(255), allowNull: true },
  status: { type: DataTypes.ENUM('draft', 'approved', 'cancelled'), defaultValue: 'draft' },
  notes: { type: DataTypes.TEXT, allowNull: true },
  createdBy: { type: DataTypes.UUID, allowNull: false },
  approvedBy: { type: DataTypes.UUID, allowNull: true },
});

// Stock Adjustment Items
const StockAdjustmentItem = sequelize.define('stock_adjustment_item', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  stockAdjustmentId: { type: DataTypes.UUID, allowNull: false },
  productId: { type: DataTypes.UUID, allowNull: false },
  variantId: { type: DataTypes.UUID, allowNull: true },
  locationId: { type: DataTypes.UUID, allowNull: true },
  systemQuantity: { type: DataTypes.DECIMAL(15, 2), allowNull: false },
  actualQuantity: { type: DataTypes.DECIMAL(15, 2), allowNull: false },
  adjustmentQuantity: {
    type: DataTypes.VIRTUAL,
    get() {
      return (this as any).actualQuantity - (this as any).systemQuantity;
    },
  },
  costImpact: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
  notes: { type: DataTypes.TEXT, allowNull: true },
});

// Audit Logs
const AuditLog = sequelize.define('audit_log', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  userId: { type: DataTypes.UUID, allowNull: false },
  action: { type: DataTypes.STRING(50), allowNull: false },
  entity: { type: DataTypes.STRING(100), allowNull: false },
  entityId: { type: DataTypes.UUID, allowNull: false },
  changes: { type: DataTypes.JSONB, allowNull: true },
  ipAddress: { type: DataTypes.STRING(50), allowNull: true },
  userAgent: { type: DataTypes.TEXT, allowNull: true },
});

// Notifications
const Notification = sequelize.define('notification', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  userId: { type: DataTypes.UUID, allowNull: false },
  type: { type: DataTypes.ENUM('low_stock', 'expiry_alert', 'approval_required', 'order_status', 'system'), allowNull: false },
  title: { type: DataTypes.STRING(255), allowNull: false },
  message: { type: DataTypes.TEXT, allowNull: false },
  referenceType: { type: DataTypes.STRING(100), allowNull: true },
  referenceId: { type: DataTypes.UUID, allowNull: true },
  priority: { type: DataTypes.ENUM('low', 'medium', 'high', 'urgent'), defaultValue: 'medium' },
  isRead: { type: DataTypes.BOOLEAN, defaultValue: false },
  readAt: { type: DataTypes.DATE, allowNull: true },
});

// ========== ASSOCIATIONS ==========

// User associations
User.belongsTo(User, { as: 'creator', foreignKey: 'createdBy' });

// Company associations
Company.hasMany(Warehouse, { foreignKey: 'companyId' });

// Warehouse associations
Warehouse.belongsTo(Company, { foreignKey: 'companyId' });
Warehouse.belongsTo(User, { as: 'manager', foreignKey: 'managerId' });
Warehouse.hasMany(WarehouseLocation, { foreignKey: 'warehouseId' });

// Warehouse Location associations
WarehouseLocation.belongsTo(Warehouse, { foreignKey: 'warehouseId' });

// Category associations
Category.belongsTo(Category, { as: 'parent', foreignKey: 'parentId' });
Category.hasMany(Category, { as: 'children', foreignKey: 'parentId' });
Category.hasMany(Product, { foreignKey: 'categoryId' });

// Unit associations
Unit.belongsTo(Unit, { as: 'baseUnit', foreignKey: 'baseUnitId' });
Unit.hasMany(Product, { foreignKey: 'baseUnitId' });

// Product associations
Product.belongsTo(Category, { foreignKey: 'categoryId' });
Product.belongsTo(Unit, { as: 'baseUnit', foreignKey: 'baseUnitId' });
Product.hasMany(ProductVariant, { foreignKey: 'productId' });
Product.hasMany(Stock, { foreignKey: 'productId' });

// Product Variant associations
ProductVariant.belongsTo(Product, { foreignKey: 'productId' });

// Stock associations
Stock.belongsTo(Product, { foreignKey: 'productId' });
Stock.belongsTo(ProductVariant, { foreignKey: 'variantId' });
Stock.belongsTo(Warehouse, { foreignKey: 'warehouseId' });
Stock.belongsTo(WarehouseLocation, { foreignKey: 'locationId' });
Stock.hasMany(StockBatch, { foreignKey: 'stockId' });
Stock.hasMany(StockSerial, { foreignKey: 'stockId' });

// Stock Batch associations
StockBatch.belongsTo(Stock, { foreignKey: 'stockId' });

// Stock Serial associations
StockSerial.belongsTo(Stock, { foreignKey: 'stockId' });

// Stock Movement associations
StockMovement.belongsTo(Product, { foreignKey: 'productId' });
StockMovement.belongsTo(ProductVariant, { foreignKey: 'variantId' });
StockMovement.belongsTo(Warehouse, { foreignKey: 'warehouseId' });
StockMovement.belongsTo(User, { as: 'creator', foreignKey: 'createdBy' });

// Purchase Order associations
PurchaseOrder.belongsTo(Supplier, { foreignKey: 'supplierId' });
PurchaseOrder.belongsTo(Warehouse, { foreignKey: 'warehouseId' });
PurchaseOrder.belongsTo(User, { as: 'creator', foreignKey: 'createdBy' });
PurchaseOrder.belongsTo(User, { as: 'approver', foreignKey: 'approvedBy' });
PurchaseOrder.hasMany(PurchaseOrderItem, { foreignKey: 'purchaseOrderId' });

// Purchase Order Item associations
PurchaseOrderItem.belongsTo(PurchaseOrder, { foreignKey: 'purchaseOrderId' });
PurchaseOrderItem.belongsTo(Product, { foreignKey: 'productId' });
PurchaseOrderItem.belongsTo(ProductVariant, { foreignKey: 'variantId' });

// Sales Order associations
SalesOrder.belongsTo(Customer, { foreignKey: 'customerId' });
SalesOrder.belongsTo(Warehouse, { foreignKey: 'warehouseId' });
SalesOrder.belongsTo(User, { as: 'creator', foreignKey: 'createdBy' });
SalesOrder.belongsTo(User, { as: 'approver', foreignKey: 'approvedBy' });
SalesOrder.hasMany(SalesOrderItem, { foreignKey: 'salesOrderId' });

// Sales Order Item associations
SalesOrderItem.belongsTo(SalesOrder, { foreignKey: 'salesOrderId' });
SalesOrderItem.belongsTo(Product, { foreignKey: 'productId' });
SalesOrderItem.belongsTo(ProductVariant, { foreignKey: 'variantId' });

// Stock Transfer associations
StockTransfer.belongsTo(Warehouse, { as: 'fromWarehouse', foreignKey: 'fromWarehouseId' });
StockTransfer.belongsTo(Warehouse, { as: 'toWarehouse', foreignKey: 'toWarehouseId' });
StockTransfer.belongsTo(User, { as: 'requester', foreignKey: 'requestedBy' });
StockTransfer.belongsTo(User, { as: 'approver', foreignKey: 'approvedBy' });
StockTransfer.hasMany(StockTransferItem, { foreignKey: 'stockTransferId' });

// Stock Transfer Item associations
StockTransferItem.belongsTo(StockTransfer, { foreignKey: 'stockTransferId' });
StockTransferItem.belongsTo(Product, { foreignKey: 'productId' });
StockTransferItem.belongsTo(ProductVariant, { foreignKey: 'variantId' });

// Stock Adjustment associations
StockAdjustment.belongsTo(Warehouse, { foreignKey: 'warehouseId' });
StockAdjustment.belongsTo(User, { as: 'creator', foreignKey: 'createdBy' });
StockAdjustment.belongsTo(User, { as: 'approver', foreignKey: 'approvedBy' });
StockAdjustment.hasMany(StockAdjustmentItem, { foreignKey: 'stockAdjustmentId' });

// Stock Adjustment Item associations
StockAdjustmentItem.belongsTo(StockAdjustment, { foreignKey: 'stockAdjustmentId' });
StockAdjustmentItem.belongsTo(Product, { foreignKey: 'productId' });
StockAdjustmentItem.belongsTo(ProductVariant, { foreignKey: 'variantId' });

// Audit Log associations
AuditLog.belongsTo(User, { foreignKey: 'userId' });

// Notification associations
Notification.belongsTo(User, { foreignKey: 'userId' });

// ========== EXPORT ALL MODELS ==========

export {
  sequelize,
  User,
  Company,
  Warehouse,
  WarehouseLocation,
  Category,
  Unit,
  Product,
  ProductVariant,
  Stock,
  StockBatch,
  StockSerial,
  StockMovement,
  Supplier,
  Customer,
  PurchaseOrder,
  PurchaseOrderItem,
  SalesOrder,
  SalesOrderItem,
  StockTransfer,
  StockTransferItem,
  StockAdjustment,
  StockAdjustmentItem,
  AuditLog,
  Notification,
};

export default {
  sequelize,
  User,
  Company,
  Warehouse,
  WarehouseLocation,
  Category,
  Unit,
  Product,
  ProductVariant,
  Stock,
  StockBatch,
  StockSerial,
  StockMovement,
  Supplier,
  Customer,
  PurchaseOrder,
  PurchaseOrderItem,
  SalesOrder,
  SalesOrderItem,
  StockTransfer,
  StockTransferItem,
  StockAdjustment,
  StockAdjustmentItem,
  AuditLog,
  Notification,
};
