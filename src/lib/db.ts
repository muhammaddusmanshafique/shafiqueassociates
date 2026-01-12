import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_tP1HrzWk3jmZ@ep-frosty-hill-ahgk7e5y-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
  ssl: {
    rejectUnauthorized: false
  },
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

export async function initializeDatabase() {
  try {
    if (process.env.NEXT_PHASE === 'phase-production-build') {
      return;
    }

    console.log('🔄 Initializing database tables...');

    // Create contact_submissions table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS contact_submissions (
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
    console.log('✅ contact_submissions table ready');

    // Add phone column if it doesn't exist (for existing tables)
    await pool.query(`
      DO $$ 
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns 
          WHERE table_name = 'contact_submissions' AND column_name = 'phone'
        ) THEN
          ALTER TABLE contact_submissions ADD COLUMN phone VARCHAR(50);
        END IF;
      END $$;
    `);

    // Create contact_replies table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS contact_replies (
        id SERIAL PRIMARY KEY,
        submission_id INTEGER REFERENCES contact_submissions(id) ON DELETE CASCADE,
        message TEXT NOT NULL,
        sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        sent_by VARCHAR(255) DEFAULT 'Admin'
      );
    `);
    console.log('✅ contact_replies table ready');

    // Create indexes for better performance
    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_contact_submissions_status ON contact_submissions(status);
    `);
    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_contact_submissions_submitted_at ON contact_submissions(submitted_at DESC);
    `);
    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_contact_replies_submission_id ON contact_replies(submission_id);
    `);
    console.log('✅ Database indexes ready');

    console.log('✅ Database initialized successfully');
  } catch (error) {
    console.error('❌ Error initializing database:', error);
    if (process.env.NEXT_PHASE === 'phase-production-build') {
      return;
    }
    throw error;
  }
}

export { pool };
