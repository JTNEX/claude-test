import { readFileSync } from 'fs';
import { join } from 'path';
import { pool, testConnection, closePool } from '../src/config/database';

async function runMigration(): Promise<void> {
  try {
    console.log('Starting database migration...');

    // Test connection first
    await testConnection();

    // Read migration file
    const migrationPath = join(__dirname, '..', 'migrations', '001_initial_schema.sql');
    const sql = readFileSync(migrationPath, 'utf-8');

    // Execute migration
    await pool.query(sql);
    console.log('✓ Migration completed successfully');

  } catch (error) {
    console.error('✗ Migration failed:', error);
    throw error;
  } finally {
    await closePool();
  }
}

// Run migration if this file is executed directly
if (require.main === module) {
  runMigration()
    .then(() => {
      console.log('Migration process completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Migration process failed:', error);
      process.exit(1);
    });
}

export { runMigration };
