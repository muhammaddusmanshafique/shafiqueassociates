import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_tP1HrzWk3jmZ@ep-frosty-hill-ahgk7e5y-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
  ssl: {
    rejectUnauthorized: false
  }
});

async function initializeDatabase() {
  try {
    console.log('🔄 Initializing database...');

    // Drop existing tables if they exist (for fresh start)
    await pool.query('DROP TABLE IF EXISTS contact_replies CASCADE;');
    await pool.query('DROP TABLE IF EXISTS contact_submissions CASCADE;');
    console.log('✅ Dropped existing tables (if any)');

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

    console.log('✅ contact_submissions table created');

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

    console.log('✅ contact_replies table created');
    console.log('✅ Database initialized successfully!');
    
    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error initializing database:', error);
    await pool.end();
    process.exit(1);
  }
}

initializeDatabase();
