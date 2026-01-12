// Database Table Creation Script
// Run with: node create-tables.js
// This script will create the tables in your Neon database

require('dotenv').config({ path: '.env.local' });
const { Pool } = require('pg');

const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_tP1HrzWk3jmZ@ep-frosty-hill-ahgk7e5y-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require';

const pool = new Pool({
  connectionString: DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

async function createTables() {
  let client;
  try {
    console.log('🔌 Connecting to database...');
    console.log('📍 Database URL:', DATABASE_URL.replace(/:[^:@]+@/, ':****@')); // Hide password
    
    client = await pool.connect();
    console.log('✅ Connected to database successfully\n');

    // Test connection
    const testResult = await client.query('SELECT NOW()');
    console.log('⏰ Database time:', testResult.rows[0].now, '\n');

    console.log('🗑️  Dropping existing tables (if any)...');
    
    // Drop tables in correct order (replies first due to foreign key)
    await client.query('DROP TABLE IF EXISTS contact_replies CASCADE;');
    await client.query('DROP TABLE IF EXISTS contact_submissions CASCADE;');
    console.log('✅ Dropped existing tables\n');

    console.log('📋 Creating contact_submissions table...');
    await client.query(`
      CREATE TABLE contact_submissions (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50),
        subject VARCHAR(500) NOT NULL,
        message TEXT NOT NULL,
        status VARCHAR(50) DEFAULT 'new',
        submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        read_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✅ contact_submissions table created\n');

    console.log('📋 Creating contact_replies table...');
    await client.query(`
      CREATE TABLE contact_replies (
        id SERIAL PRIMARY KEY,
        submission_id INTEGER REFERENCES contact_submissions(id) ON DELETE CASCADE,
        message TEXT NOT NULL,
        sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        sent_by VARCHAR(255) DEFAULT 'Admin'
      );
    `);
    console.log('✅ contact_replies table created\n');

    console.log('📊 Creating indexes...');
    await client.query(`
      CREATE INDEX idx_contact_submissions_status ON contact_submissions(status);
    `);
    await client.query(`
      CREATE INDEX idx_contact_submissions_submitted_at ON contact_submissions(submitted_at DESC);
    `);
    await client.query(`
      CREATE INDEX idx_contact_replies_submission_id ON contact_replies(submission_id);
    `);
    console.log('✅ Indexes created\n');

    // Verify tables
    console.log('🔍 Verifying tables...');
    const tablesResult = await client.query(`
      SELECT tablename 
      FROM pg_tables 
      WHERE schemaname = 'public' 
      AND tablename IN ('contact_submissions', 'contact_replies')
      ORDER BY tablename;
    `);

    console.log('\n📊 Created Tables:');
    tablesResult.rows.forEach(row => {
      console.log(`   ✓ ${row.tablename}`);
    });

    // Get table structure
    console.log('\n📋 Table Structure:');
    const structureResult = await client.query(`
      SELECT 
        table_name,
        column_name,
        data_type,
        is_nullable
      FROM information_schema.columns
      WHERE table_name IN ('contact_submissions', 'contact_replies')
      ORDER BY table_name, ordinal_position;
    `);

    let currentTable = '';
    structureResult.rows.forEach(row => {
      if (row.table_name !== currentTable) {
        currentTable = row.table_name;
        console.log(`\n   ${currentTable}:`);
      }
      console.log(`     - ${row.column_name} (${row.data_type}) ${row.is_nullable === 'NO' ? 'NOT NULL' : ''}`);
    });

    console.log('\n✅ Database tables created successfully!');
    console.log('🎉 You can now use the contact form and admin panel.\n');
    
  } catch (error) {
    console.error('\n❌ Error creating tables:', error.message);
    console.error('\nFull error:', error);
    
    if (error.code === 'ECONNREFUSED') {
      console.error('\n💡 Tip: Check if your database URL is correct and the database is accessible.');
    } else if (error.code === '28P01') {
      console.error('\n💡 Tip: Check if your database credentials (username/password) are correct.');
    } else if (error.code === '3D000') {
      console.error('\n💡 Tip: Check if the database name in your URL is correct.');
    }
    
    process.exit(1);
  } finally {
    if (client) {
      client.release();
    }
    await pool.end();
  }
}

createTables();

