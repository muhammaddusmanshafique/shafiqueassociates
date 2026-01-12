-- PostgreSQL Database Initialization Script for Neon DB
-- Run this script to create the required tables
-- New Database URL: postgresql://neondb_owner:npg_tP1HrzWk3jmZ@ep-frosty-hill-ahgk7e5y-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require

-- Drop existing tables if they exist (for fresh start)
DROP TABLE IF EXISTS contact_replies CASCADE;
DROP TABLE IF EXISTS contact_submissions CASCADE;

-- Create contact_submissions table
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

-- Create contact_replies table
CREATE TABLE contact_replies (
  id SERIAL PRIMARY KEY,
  submission_id INTEGER REFERENCES contact_submissions(id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  sent_by VARCHAR(255) DEFAULT 'Admin'
);

-- Add indexes for better query performance
CREATE INDEX idx_contact_submissions_status ON contact_submissions(status);
CREATE INDEX idx_contact_submissions_submitted_at ON contact_submissions(submitted_at DESC);
CREATE INDEX idx_contact_replies_submission_id ON contact_replies(submission_id);

-- Verify tables were created
SELECT 'Tables created successfully!' AS status;
SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND tablename IN ('contact_submissions', 'contact_replies');
