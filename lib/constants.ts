// User roles
export const USER_ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  WAREHOUSE_MANAGER: 'warehouse_manager',
  SALES: 'sales',
  PURCHASER: 'purchaser',
  VIEWER: 'viewer',
} as const;

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

// User status
export const USER_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  SUSPENDED: 'suspended',
} as const;

export type UserStatus = (typeof USER_STATUS)[keyof typeof USER_STATUS];

// Company status
export const COMPANY_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
} as const;

// Warehouse types
export const WAREHOUSE_TYPES = {
  MAIN: 'main',
  BRANCH: 'branch',
  TRANSIT: 'transit',
  VIRTUAL: 'virtual',
} as const;

// Warehouse status
export const WAREHOUSE_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  MAINTENANCE: 'maintenance',
} as const;

// Location status
export const LOCATION_STATUS = {
  AVAILABLE: 'available',
  FULL: 'full',
  RESERVED: 'reserved',
  BLOCKED: 'blocked',
} as const;

// Category status
export const CATEGORY_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
} as const;

// Unit types
export const UNIT_TYPES = {
  BASE: 'base',
  DERIVED: 'derived',
} as const;

// Product types
export const PRODUCT_TYPES = {
  FINISHED_GOODS: 'finished_goods',
  RAW_MATERIAL: 'raw_material',
  COMPONENT: 'component',
  SERVICE: 'service',
} as const;

// Batch status
export const BATCH_STATUS = {
  ACTIVE: 'active',
  QUARANTINE: 'quarantine',
  EXPIRED: 'expired',
  DEPLETED: 'depleted',
} as const;

// Serial status
export const SERIAL_STATUS = {
  AVAILABLE: 'available',
  RESERVED: 'reserved',
  SOLD: 'sold',
  DEFECTIVE: 'defective',
} as const;

// Supplier/Customer status
export const PARTNER_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  BLACKLISTED: 'blacklisted',
} as const;

// Price levels
export const PRICE_LEVELS = {
  RETAIL: 'retail',
  WHOLESALE: 'wholesale',
  DISTRIBUTOR: 'distributor',
} as const;

// Purchase order status
export const PO_STATUS = {
  DRAFT: 'draft',
  PENDING: 'pending',
  APPROVED: 'approved',
  PARTIALLY_RECEIVED: 'partially_received',
  RECEIVED: 'received',
  CANCELLED: 'cancelled',
} as const;

// Sales order status
export const SO_STATUS = {
  DRAFT: 'draft',
  PENDING: 'pending',
  APPROVED: 'approved',
  PROCESSING: 'processing',
  PARTIALLY_FULFILLED: 'partially_fulfilled',
  FULFILLED: 'fulfilled',
  CANCELLED: 'cancelled',
} as const;

// Payment status
export const PAYMENT_STATUS = {
  UNPAID: 'unpaid',
  PARTIAL: 'partial',
  PAID: 'paid',
} as const;

// Goods receipt status
export const GR_STATUS = {
  DRAFT: 'draft',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

// Item condition
export const ITEM_CONDITION = {
  GOOD: 'good',
  DAMAGED: 'damaged',
  EXPIRED: 'expired',
} as const;

// Delivery status
export const DELIVERY_STATUS = {
  DRAFT: 'draft',
  IN_TRANSIT: 'in_transit',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
} as const;

// Transfer status
export const TRANSFER_STATUS = {
  DRAFT: 'draft',
  PENDING: 'pending',
  IN_TRANSIT: 'in_transit',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

// Adjustment types
export const ADJUSTMENT_TYPES = {
  PHYSICAL_COUNT: 'physical_count',
  DAMAGE: 'damage',
  LOSS: 'loss',
  FOUND: 'found',
  CORRECTION: 'correction',
  WRITE_OFF: 'write_off',
} as const;

// Adjustment status
export const ADJUSTMENT_STATUS = {
  DRAFT: 'draft',
  APPROVED: 'approved',
  CANCELLED: 'cancelled',
} as const;

// Movement types
export const MOVEMENT_TYPES = {
  PURCHASE: 'purchase',
  SALE: 'sale',
  TRANSFER_IN: 'transfer_in',
  TRANSFER_OUT: 'transfer_out',
  ADJUSTMENT: 'adjustment',
  RETURN: 'return',
  WRITE_OFF: 'write_off',
} as const;

// Notification types
export const NOTIFICATION_TYPES = {
  LOW_STOCK: 'low_stock',
  EXPIRY_ALERT: 'expiry_alert',
  APPROVAL_REQUIRED: 'approval_required',
  ORDER_STATUS: 'order_status',
  SYSTEM: 'system',
} as const;

// Notification priority
export const NOTIFICATION_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent',
} as const;

// Pagination defaults
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
} as const;

// Date formats
export const DATE_FORMATS = {
  DATE: 'yyyy-MM-dd',
  DATETIME: 'yyyy-MM-dd HH:mm:ss',
  DISPLAY: 'MMM dd, yyyy',
  DISPLAY_DATETIME: 'MMM dd, yyyy HH:mm',
} as const;

// Stock valuation methods
export const VALUATION_METHODS = {
  FIFO: 'fifo',
  LIFO: 'lifo',
  AVERAGE: 'average',
} as const;

// Report types
export const REPORT_TYPES = {
  STOCK_VALUE: 'stock_value',
  MOVEMENT_SUMMARY: 'movement_summary',
  INVENTORY_AGING: 'inventory_aging',
  LOW_STOCK: 'low_stock',
  EXPIRY_ALERT: 'expiry_alert',
  TOP_PRODUCTS: 'top_products',
  SUPPLIER_PERFORMANCE: 'supplier_performance',
  CUSTOMER_ANALYTICS: 'customer_analytics',
} as const;

// File upload
export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  ALLOWED_DOCUMENT_TYPES: ['application/pdf', 'application/vnd.ms-excel', 'text/csv'],
} as const;

// API response messages
export const MESSAGES = {
  SUCCESS: {
    CREATED: 'Record created successfully',
    UPDATED: 'Record updated successfully',
    DELETED: 'Record deleted successfully',
    APPROVED: 'Record approved successfully',
    COMPLETED: 'Operation completed successfully',
  },
  ERROR: {
    UNAUTHORIZED: 'Unauthorized access',
    FORBIDDEN: 'Access forbidden',
    NOT_FOUND: 'Record not found',
    VALIDATION: 'Validation error',
    SERVER: 'Internal server error',
    INSUFFICIENT_STOCK: 'Insufficient stock available',
    INVALID_STATUS: 'Invalid status transition',
  },
} as const;
