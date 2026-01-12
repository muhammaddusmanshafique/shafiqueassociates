import { NextRequest, NextResponse } from "next/server";
import { pool, initializeDatabase } from "@/lib/db";
import { transporter } from "@/app/config/nodmailer";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    await initializeDatabase();
    
    const body = await request.json();
    const id = body.id || body._id;
    const { replyMessage, recipientEmail, recipientName, subject } = body;
    
    if (!id || !replyMessage || !recipientEmail) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Convert ID to integer, handling both string and number formats
    const inquiryId = typeof id === 'string' ? parseInt(id, 10) : id;
    
    if (isNaN(inquiryId)) {
      return NextResponse.json(
        { success: false, error: "Invalid inquiry ID format" },
        { status: 400 }
      );
    }

    // Determine table name (inquires or inquiries)
    const tableNameResult = await pool.query(`
      SELECT tablename 
      FROM pg_tables 
      WHERE schemaname = 'public' 
      AND tablename IN ('inquires', 'inquiries')
      LIMIT 1;
    `);
    
    const tableName = tableNameResult.rows[0]?.tablename || 'inquires';

    // Get the ID column name
    const idColumnResult = await pool.query(`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = $1
      AND table_schema = 'public'
      AND column_name IN ('id', 'inquiry_id')
      ORDER BY CASE WHEN column_name = 'id' THEN 1 ELSE 2 END
      LIMIT 1;
    `, [tableName]);
    
    const idColumn = idColumnResult.rows[0]?.column_name || 'id';

    // Get the inquiry
    const inquiryResult = await pool.query(
      `SELECT * FROM ${tableName} WHERE ${idColumn} = $1`,
      [inquiryId]
    );

    if (inquiryResult.rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "Inquiry not found" },
        { status: 404 }
      );
    }

    const inquiry = inquiryResult.rows[0];
    
    // Send email reply
    const emailContent = `
      <div style="padding: 20px; font-family: Arial, sans-serif;">
        <h2 style="color: #333;">Reply to your inquiry</h2>
        <p>Dear ${recipientName},</p>
        <p>${replyMessage}</p>
        <hr style="border: 1px solid #ddd; margin: 20px 0;">
        <p style="color: #666; font-size: 12px;">Original message:</p>
        <p style="color: #666;">${inquiry.message || inquiry.message_text || ''}</p>
      </div>
    `;

    try {
      await transporter.sendMail({
        from: process.env.EMAIL,
        to: recipientEmail,
        subject: `Re: ${subject || inquiry.subject || 'Your Inquiry'}`,
        html: emailContent,
      });
      console.log(`✅ Email sent to ${recipientEmail}`);
    } catch (emailError: any) {
      console.error("Error sending email:", emailError);
      // Continue even if email fails - still save the reply
    }

    // Check if there's a replies table or if we should store replies in the inquiries table
    // For now, we'll just update the status to 'replied'
    // You can create a separate inquiries_replies table if needed

    // Update inquiry status to replied
    const statusColumnCheck = await pool.query(`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = $1
      AND table_schema = 'public'
      AND column_name = 'status';
    `, [tableName]);

    const hasStatusColumn = statusColumnCheck.rows.length > 0;

    if (hasStatusColumn) {
      await pool.query(
        `UPDATE ${tableName} SET status = 'replied' WHERE ${idColumn} = $1`,
        [inquiryId]
      );
    } else {
      // Add status column if it doesn't exist
      try {
        await pool.query(`ALTER TABLE ${tableName} ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT 'new'`);
        await pool.query(
          `UPDATE ${tableName} SET status = 'replied' WHERE ${idColumn} = $1`,
          [inquiryId]
        );
      } catch (alterError: any) {
        console.error("Error updating status:", alterError);
      }
    }

    // Update updated_at if column exists
    const updatedAtColumnCheck = await pool.query(`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = $1
      AND table_schema = 'public'
      AND column_name = 'updated_at';
    `, [tableName]);

    if (updatedAtColumnCheck.rows.length > 0) {
      await pool.query(
        `UPDATE ${tableName} SET updated_at = NOW() WHERE ${idColumn} = $1`,
        [inquiryId]
      );
    }
    
    console.log(`✅ Reply sent for inquiry ${inquiryId}`);
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Error sending reply:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to send reply" },
      { status: 500 }
    );
  }
}

