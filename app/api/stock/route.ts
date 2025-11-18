import { NextRequest, NextResponse } from 'next/server';
import { Stock, Product, Warehouse, WarehouseLocation } from '@/lib/db/models';
import { getServerSession } from '@/lib/auth/middleware';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const warehouseId = searchParams.get('warehouseId');
    const productId = searchParams.get('productId');

    const offset = (page - 1) * limit;

    const where: any = {};
    if (warehouseId) where.warehouseId = warehouseId;
    if (productId) where.productId = productId;

    const { count, rows } = await Stock.findAndCountAll({
      where,
      include: [
        { model: Product, as: 'product' },
        { model: Warehouse, as: 'warehouse' },
        { model: WarehouseLocation, as: 'warehouse_location' },
      ],
      limit,
      offset,
      order: [['updatedAt', 'DESC']],
    });

    return NextResponse.json({
      data: rows,
      pagination: {
        total: count,
        page,
        limit,
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error: any) {
    console.error('Error fetching stock:', error);
    return NextResponse.json({ error: 'Internal server error', message: error.message }, { status: 500 });
  }
}
