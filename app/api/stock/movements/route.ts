import { NextRequest, NextResponse } from 'next/server';
import { StockService } from '@/lib/services/stockService';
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
    const productId = searchParams.get('productId');
    const warehouseId = searchParams.get('warehouseId');
    const movementType = searchParams.get('movementType');

    const offset = (page - 1) * limit;

    const result = await StockService.getStockMovements({
      productId: productId || undefined,
      warehouseId: warehouseId || undefined,
      movementType: movementType || undefined,
      limit,
      offset,
    });

    return NextResponse.json({
      data: result.movements,
      pagination: {
        total: result.total,
        page,
        limit,
        totalPages: Math.ceil(result.total / limit),
      },
    });
  } catch (error: any) {
    console.error('Error fetching stock movements:', error);
    return NextResponse.json({ error: 'Internal server error', message: error.message }, { status: 500 });
  }
}
