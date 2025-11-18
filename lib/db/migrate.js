/**
 * Database Migration Script
 * Syncs all Sequelize models to PostgreSQL database
 * WARNING: Use with caution in production!
 */

const { sequelize } = require('./models');
const { testConnection, syncDatabase } = require('./sequelize');

async function runMigration() {
  try {
    console.log('🔄 Starting database migration...\n');

    // Test database connection first
    console.log('Testing database connection...');
    const connected = await testConnection();

    if (!connected) {
      console.error('❌ Cannot connect to database. Please check your DATABASE_URL');
      process.exit(1);
    }

    // Ask for confirmation if not in development
    if (process.env.NODE_ENV === 'production') {
      console.log('\n⚠️  WARNING: You are running migration in PRODUCTION!');
      console.log('This will modify your database schema.');
      console.log('Press Ctrl+C to cancel or wait 5 seconds to continue...\n');
      await new Promise((resolve) => setTimeout(resolve, 5000));
    }

    // Sync database
    const syncOptions = {
      // force: true will drop and recreate tables (USE WITH CAUTION!)
      force: process.env.FORCE_SYNC === 'true',
      // alter: true will alter tables to match models (safer)
      alter: process.env.ALTER_SYNC === 'true',
    };

    if (syncOptions.force) {
      console.log('⚠️  FORCE SYNC: This will DROP all tables and recreate them!');
      console.log('Waiting 3 seconds before proceeding...\n');
      await new Promise((resolve) => setTimeout(resolve, 3000));
    }

    console.log('Syncing database with options:', syncOptions);
    await syncDatabase(syncOptions);

    console.log('\n✅ Database migration completed successfully!');
    console.log('\n📝 Next steps:');
    console.log('   1. Run "npm run db:seed" to populate initial data');
    console.log('   2. Start your application with "npm run dev"\n');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Migration failed:', error);
    process.exit(1);
  }
}

// Run migration
runMigration();
