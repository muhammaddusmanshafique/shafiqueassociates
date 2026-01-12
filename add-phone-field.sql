-- Migration script to add phone field to existing contact_submissions table
-- Run this if your database already exists without the phone field

-- Add phone column to contact_submissions table
ALTER TABLE contact_submissions 
ADD COLUMN IF NOT EXISTS phone VARCHAR(50);

-- Verify the column was added
SELECT column_name, data_type, character_maximum_length
FROM information_schema.columns
WHERE table_name = 'contact_submissions' 
AND column_name = 'phone';
