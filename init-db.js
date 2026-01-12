// Database initialization script
// Run with: node init-db.js

require('dotenv').config({ path: '.env.local' });
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_tP1HrzWk3jmZ@ep-frosty-hill-ahgk7e5y-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
  ssl: {
    rejectUnauthorized: false
  }
});

async function initializeDatabase() {
  try {
    console.log('Connecting to database...');
    
    // Test connection
    await pool.query('SELECT NOW()');
    console.log('✓ Connected to database successfully\n');

    console.log('Dropping existing tables (if any)...');
    
    // Drop existing tables if they exist (for fresh start)
    await pool.query('DROP TABLE IF EXISTS contact_replies CASCADE;');
    await pool.query('DROP TABLE IF EXISTS contact_submissions CASCADE;');
    console.log('✓ Dropped existing tables (if any)\n');

    console.log('Creating new tables...');

    // Create contact_submissions table
    await pool.query(`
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

    console.log('✓ contact_submissions table created');

    // Create contact_replies table
    await pool.query(`
      CREATE TABLE contact_replies (
        id SERIAL PRIMARY KEY,
        submission_id INTEGER REFERENCES contact_submissions(id) ON DELETE CASCADE,
        message TEXT NOT NULL,
        sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        sent_by VARCHAR(255) DEFAULT 'Admin'
      );
    `);

    console.log('✓ contact_replies table created');

    // Create indexes
    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_contact_submissions_status 
      ON contact_submissions(status);
    `);
    console.log('✓ Index created: idx_contact_submissions_status');

    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_contact_submissions_submitted_at 
      ON contact_submissions(submitted_at DESC);
    `);
    console.log('✓ Index created: idx_contact_submissions_submitted_at');

    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_contact_replies_submission_id 
      ON contact_replies(submission_id);
    `);
    console.log('✓ Index created: idx_contact_replies_submission_id');

    // Verify tables
    const result = await pool.query(`
      SELECT tablename 
      FROM pg_tables 
      WHERE schemaname = 'public' 
      AND tablename IN ('contact_submissions', 'contact_replies')
      ORDER BY tablename;
    `);

    console.log('\n📊 Database Tables:');
    result.rows.forEach(row => {
      console.log(`  ✓ ${row.tablename}`);
    });

    console.log('\n✅ Database initialized successfully!');
    console.log('You can now use the contact form admin panel.\n');
    
    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error initializing database:', error.message);
    console.error('\nDetails:', error);
    await pool.end();
    process.exit(1);
  }
}

initializeDatabase();
