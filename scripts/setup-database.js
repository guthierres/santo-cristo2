#!/usr/bin/env node

/**
 * Database setup script for Turso
 * Run with: node scripts/setup-database.js
 */

import { createClient } from '@libsql/client';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const databaseUrl = process.env.VITE_TURSO_DATABASE_URL;
const authToken = process.env.VITE_TURSO_AUTH_TOKEN;

if (!databaseUrl || !authToken) {
  console.error('❌ Missing required environment variables:');
  console.error('   VITE_TURSO_DATABASE_URL');
  console.error('   VITE_TURSO_AUTH_TOKEN');
  console.error('\nPlease check your .env file or environment configuration.');
  process.exit(1);
}

const client = createClient({
  url: databaseUrl,
  authToken: authToken,
});

async function setupDatabase() {
  try {
    console.log('🚀 Setting up Turso database...');
    
    // Read and execute schema
    const schemaPath = join(__dirname, '..', 'turso', 'schema.sql');
    const schema = readFileSync(schemaPath, 'utf8');
    
    console.log('📋 Creating tables and indexes...');
    
    // Split schema into individual statements and execute them
    const statements = schema.split(';').filter(stmt => stmt.trim().length > 0);
    for (const statement of statements) {
      if (statement.trim()) {
        await client.execute(statement.trim() + ';');
      }
    }
    
    // Read and execute seed data
    const seedPath = join(__dirname, '..', 'turso', 'seed.sql');
    const seedData = readFileSync(seedPath, 'utf8');
    
    console.log('🌱 Inserting seed data...');
    
    // Split seed data into individual statements and execute them
    const seedStatements = seedData.split(';').filter(stmt => stmt.trim().length > 0);
    for (const statement of seedStatements) {
      if (statement.trim()) {
        await client.execute(statement.trim() + ';');
      }
    }
    
    console.log('✅ Database setup completed successfully!');
    console.log('\n📊 Database is ready with:');
    console.log('   - Parish information');
    console.log('   - Sample timeline events');
    console.log('   - Mass schedules');
    console.log('   - Sample slides and photos');
    console.log('   - Sample priest information');
    
  } catch (error) {
    console.error('❌ Database setup failed:', error);
    process.exit(1);
  } finally {
    // Note: LibSQL client doesn't have a close method in some versions
    // client.close();
  }
}

setupDatabase();