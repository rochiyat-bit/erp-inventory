/**
 * Database Seeder
 * Seeds initial data for development and testing
 */

import { sequelize, User, Company, Warehouse, Category, Unit, Product } from '../models';

export async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');

    // Sync database (only in development)
    if (process.env.NODE_ENV === 'development') {
      await sequelize.sync({ force: true });
      console.log('✅ Database synced');
    }

    // Create default company
    const company = await Company.create({
      name: 'Demo Company',
      code: 'DEMO',
      email: 'info@democompany.com',
      phone: '+1234567890',
      address: '123 Business Street, City, Country',
      status: 'active',
    });
    console.log('✅ Company created');

    // Create admin user
    const adminUser = await User.create({
      email: 'admin@example.com',
      password: 'Admin@123', // Will be hashed automatically
      fullName: 'System Administrator',
      phone: '+1234567890',
      role: 'super_admin',
      status: 'active',
    });
    console.log('✅ Admin user created');

    // Create additional users
    await User.create({
      email: 'manager@example.com',
      password: 'Manager@123',
      fullName: 'Warehouse Manager',
      phone: '+1234567891',
      role: 'warehouse_manager',
      status: 'active',
      createdBy: adminUser.id,
    });

    await User.create({
      email: 'sales@example.com',
      password: 'Sales@123',
      fullName: 'Sales Representative',
      phone: '+1234567892',
      role: 'sales',
      status: 'active',
      createdBy: adminUser.id,
    });
    console.log('✅ Additional users created');

    // Create warehouses
    const mainWarehouse = await Warehouse.create({
      companyId: company.id,
      code: 'WH-MAIN',
      name: 'Main Warehouse',
      address: '456 Warehouse Ave, City, Country',
      phone: '+1234567893',
      type: 'main',
      capacity: 10000,
      status: 'active',
    });

    await Warehouse.create({
      companyId: company.id,
      code: 'WH-BRANCH',
      name: 'Branch Warehouse',
      address: '789 Branch St, City, Country',
      phone: '+1234567894',
      type: 'branch',
      capacity: 5000,
      status: 'active',
    });
    console.log('✅ Warehouses created');

    // Create units
    const pcs = await Unit.create({
      name: 'Piece',
      symbol: 'pcs',
      type: 'base',
      conversionFactor: 1,
    });

    await Unit.create({
      name: 'Box',
      symbol: 'box',
      type: 'derived',
      baseUnitId: pcs.id,
      conversionFactor: 12,
    });

    await Unit.create({
      name: 'Kilogram',
      symbol: 'kg',
      type: 'base',
      conversionFactor: 1,
    });

    await Unit.create({
      name: 'Liter',
      symbol: 'L',
      type: 'base',
      conversionFactor: 1,
    });
    console.log('✅ Units created');

    // Create categories
    const electronics = await Category.create({
      name: 'Electronics',
      code: 'ELEC',
      description: 'Electronic products',
      level: 1,
      status: 'active',
    });

    const computers = await Category.create({
      name: 'Computers',
      code: 'COMP',
      description: 'Computer equipment',
      level: 2,
      parentId: electronics.id,
      path: `${electronics.id}`,
      status: 'active',
    });

    const rawMaterials = await Category.create({
      name: 'Raw Materials',
      code: 'RAW',
      description: 'Raw materials for production',
      level: 1,
      status: 'active',
    });

    const finishedGoods = await Category.create({
      name: 'Finished Goods',
      code: 'FIN',
      description: 'Finished products ready for sale',
      level: 1,
      status: 'active',
    });
    console.log('✅ Categories created');

    // Create sample products
    await Product.create({
      sku: 'LAPTOP-001',
      barcode: '1234567890123',
      name: 'Business Laptop',
      description: 'High-performance business laptop',
      categoryId: computers.id,
      baseUnitId: pcs.id,
      type: 'finished_goods',
      costPrice: 800.0,
      sellingPrice: 1200.0,
      minStock: 5,
      maxStock: 50,
      reorderPoint: 10,
      reorderQuantity: 20,
      leadTimeDays: 7,
      isActive: true,
      isBatchTracked: false,
      isSerialTracked: true,
    });

    await Product.create({
      sku: 'MOUSE-001',
      barcode: '1234567890124',
      name: 'Wireless Mouse',
      description: 'Ergonomic wireless mouse',
      categoryId: computers.id,
      baseUnitId: pcs.id,
      type: 'finished_goods',
      costPrice: 15.0,
      sellingPrice: 25.0,
      minStock: 20,
      maxStock: 200,
      reorderPoint: 30,
      reorderQuantity: 50,
      leadTimeDays: 5,
      isActive: true,
      isBatchTracked: false,
      isSerialTracked: false,
    });

    await Product.create({
      sku: 'CABLE-USB-001',
      barcode: '1234567890125',
      name: 'USB-C Cable',
      description: 'USB-C to USB-A cable 2m',
      categoryId: electronics.id,
      baseUnitId: pcs.id,
      type: 'component',
      costPrice: 5.0,
      sellingPrice: 10.0,
      minStock: 50,
      maxStock: 500,
      reorderPoint: 75,
      reorderQuantity: 100,
      leadTimeDays: 3,
      isActive: true,
      isBatchTracked: false,
      isSerialTracked: false,
    });
    console.log('✅ Sample products created');

    console.log('\n🎉 Database seeding completed successfully!');
    console.log('\n📝 Default credentials:');
    console.log('   Admin: admin@example.com / Admin@123');
    console.log('   Manager: manager@example.com / Manager@123');
    console.log('   Sales: sales@example.com / Sales@123');

    return true;
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

// Run seeder if executed directly
if (require.main === module) {
  seedDatabase()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}
