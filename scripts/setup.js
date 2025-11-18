/**
 * Quick Setup Script
 * Runs migration and seeding in one go
 */

const { execSync } = require('child_process');

async function setup() {
  try {
    console.log('🚀 Starting ERP Inventory System Setup...\n');

    console.log('Step 1/2: Running database migration...');
    execSync('node lib/db/migrate.js', { stdio: 'inherit' });

    console.log('\nStep 2/2: Seeding database with initial data...');
    execSync('node lib/db/seeders/index.js', { stdio: 'inherit' });

    console.log('\n✅ Setup completed successfully!');
    console.log('\n🎉 Your ERP Inventory System is ready to use!');
    console.log('\n📝 Default login credentials:');
    console.log('   Email: admin@example.com');
    console.log('   Password: Admin@123');
    console.log('\n▶️  Start the development server: npm run dev\n');
  } catch (error) {
    console.error('\n❌ Setup failed:', error.message);
    process.exit(1);
  }
}

setup();
