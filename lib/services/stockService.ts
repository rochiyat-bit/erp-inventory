/**
 * Stock Service
 * Core business logic for stock management
 */

import { Stock, StockMovement, Product, Warehouse, sequelize } from '../db/models';
import { MOVEMENT_TYPES } from '../constants';
import { Transaction } from 'sequelize';

export class StockService {
  /**
   * Get stock for a product in a specific warehouse
   */
  static async getStock(productId: string, warehouseId: string, variantId?: string) {
    return await Stock.findOne({
      where: {
        productId,
        warehouseId,
        ...(variantId && { variantId }),
      },
      include: [
        { model: Product, as: 'product' },
        { model: Warehouse, as: 'warehouse' },
      ],
    });
  }

  /**
   * Update stock quantity with transaction safety
   */
  static async updateStock(
    productId: string,
    warehouseId: string,
    quantityChange: number,
    movementType: string,
    referenceType: string,
    referenceId: string,
    referenceNumber: string,
    unitCost: number,
    userId: string,
    variantId?: string,
    locationId?: string,
    notes?: string,
    transaction?: Transaction
  ) {
    const t = transaction || (await sequelize.transaction());

    try {
      // Find or create stock record
      let stock = await Stock.findOne({
        where: {
          productId,
          warehouseId,
          ...(variantId && { variantId }),
          ...(locationId && { locationId }),
        },
        transaction: t,
        lock: true, // Pessimistic locking
      });

      const quantityBefore = stock ? parseFloat(stock.quantity.toString()) : 0;

      if (!stock) {
        stock = await Stock.create(
          {
            productId,
            warehouseId,
            variantId,
            locationId,
            quantity: 0,
            reservedQuantity: 0,
            lastMovementAt: new Date(),
          } as any,
          { transaction: t }
        );
      }

      // Update quantity
      const newQuantity = quantityBefore + quantityChange;

      if (newQuantity < 0) {
        throw new Error('Insufficient stock available');
      }

      await stock.update(
        {
          quantity: newQuantity,
          lastMovementAt: new Date(),
        },
        { transaction: t }
      );

      // Create stock movement record
      await StockMovement.create(
        {
          productId,
          variantId,
          warehouseId,
          locationId,
          movementType,
          referenceType,
          referenceId,
          referenceNumber,
          quantityBefore,
          quantity: quantityChange,
          quantityAfter: newQuantity,
          unitCost,
          totalCost: Math.abs(quantityChange) * unitCost,
          movementDate: new Date(),
          createdBy: userId,
          notes,
        } as any,
        { transaction: t }
      );

      if (!transaction) {
        await t.commit();
      }

      return stock;
    } catch (error) {
      if (!transaction) {
        await t.rollback();
      }
      throw error;
    }
  }

  /**
   * Reserve stock for sales orders
   */
  static async reserveStock(
    productId: string,
    warehouseId: string,
    quantity: number,
    variantId?: string,
    transaction?: Transaction
  ) {
    const t = transaction || (await sequelize.transaction());

    try {
      const stock = await Stock.findOne({
        where: { productId, warehouseId, ...(variantId && { variantId }) },
        transaction: t,
        lock: true,
      });

      if (!stock) {
        throw new Error('Stock not found');
      }

      const currentAvailable = parseFloat(stock.quantity.toString()) - parseFloat(stock.reservedQuantity.toString());

      if (currentAvailable < quantity) {
        throw new Error('Insufficient stock available for reservation');
      }

      await stock.update(
        {
          reservedQuantity: parseFloat(stock.reservedQuantity.toString()) + quantity,
        },
        { transaction: t }
      );

      if (!transaction) {
        await t.commit();
      }

      return stock;
    } catch (error) {
      if (!transaction) {
        await t.rollback();
      }
      throw error;
    }
  }

  /**
   * Release reserved stock
   */
  static async releaseReservedStock(
    productId: string,
    warehouseId: string,
    quantity: number,
    variantId?: string,
    transaction?: Transaction
  ) {
    const t = transaction || (await sequelize.transaction());

    try {
      const stock = await Stock.findOne({
        where: { productId, warehouseId, ...(variantId && { variantId }) },
        transaction: t,
        lock: true,
      });

      if (!stock) {
        throw new Error('Stock not found');
      }

      await stock.update(
        {
          reservedQuantity: Math.max(0, parseFloat(stock.reservedQuantity.toString()) - quantity),
        },
        { transaction: t }
      );

      if (!transaction) {
        await t.commit();
      }

      return stock;
    } catch (error) {
      if (!transaction) {
        await t.rollback();
      }
      throw error;
    }
  }

  /**
   * Get stock movements with filters
   */
  static async getStockMovements(filters: {
    productId?: string;
    warehouseId?: string;
    movementType?: string;
    startDate?: Date;
    endDate?: Date;
    limit?: number;
    offset?: number;
  }) {
    const where: any = {};

    if (filters.productId) where.productId = filters.productId;
    if (filters.warehouseId) where.warehouseId = filters.warehouseId;
    if (filters.movementType) where.movementType = filters.movementType;
    if (filters.startDate || filters.endDate) {
      where.movementDate = {};
      if (filters.startDate) where.movementDate.gte = filters.startDate;
      if (filters.endDate) where.movementDate.lte = filters.endDate;
    }

    const { count, rows } = await StockMovement.findAndCountAll({
      where,
      include: [
        { model: Product, as: 'product' },
        { model: Warehouse, as: 'warehouse' },
      ],
      order: [['movementDate', 'DESC']],
      limit: filters.limit || 20,
      offset: filters.offset || 0,
    });

    return { total: count, movements: rows };
  }

  /**
   * Get low stock products
   */
  static async getLowStockProducts(warehouseId?: string) {
    const products = await Product.findAll({
      where: { isActive: true },
      include: [
        {
          model: Stock,
          as: 'stocks',
          ...(warehouseId && { where: { warehouseId } }),
        },
      ],
    });

    return products.filter((product: any) => {
      const totalStock = product.stocks.reduce(
        (sum: number, stock: any) => sum + parseFloat(stock.quantity),
        0
      );
      return totalStock <= product.reorderPoint;
    });
  }

  /**
   * Calculate total stock value
   */
  static async calculateStockValue(warehouseId?: string) {
    const stocks = await Stock.findAll({
      ...(warehouseId && { where: { warehouseId } }),
      include: [{ model: Product, as: 'product' }],
    });

    return stocks.reduce((total: number, stock: any) => {
      const quantity = parseFloat(stock.quantity);
      const costPrice = parseFloat(stock.product.costPrice);
      return total + quantity * costPrice;
    }, 0);
  }
}
