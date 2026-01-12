import { NextRequest, NextResponse } from "next/server";
import { pool, initializeDatabase } from "@/lib/db";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    console.log("🔄 Fetching inquiries from database...");
    
    // Initialize database connection
    await initializeDatabase();
    console.log("✅ Database initialized");
    
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get("status") || "all";
    
    console.log(`📊 Fetching inquiries with status: ${status}`);
    
    // First, check if the inquires table exists and get its structure
    let tableExists = false;
    try {
      const tableCheck = await pool.query(`
        SELECT EXISTS (
          SELECT FROM information_schema.tables 
          WHERE table_schema = 'public' 
          AND table_name = 'inquires'
        );
      `);
      tableExists = tableCheck.rows[0]?.exists || false;
      
      if (!tableExists) {
        // Try alternative spelling
        const altCheck = await pool.query(`
          SELECT EXISTS (
            SELECT FROM information_schema.tables 
            WHERE table_schema = 'public' 
            AND table_name = 'inquiries'
          );
        `);
        tableExists = altCheck.rows[0]?.exists || false;
      }
    } catch (error) {
      console.error("Error checking table existence:", error);
    }
    
    if (!tableExists) {
      return NextResponse.json(
        { 
          success: false, 
          error: "Inquiries table not found. Please check if the table name is 'inquires' or 'inquiries'." 
        },
        { status: 404 }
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
    console.log(`📋 Using table name: ${tableName}`);
    
    // Get table columns to build a flexible query
    const columnsResult = await pool.query(`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = $1
      AND table_schema = 'public'
      ORDER BY ordinal_position;
    `, [tableName]);
    
    const columns = columnsResult.rows.map(row => row.column_name);
    console.log("📋 Available columns:", columns);
    
    // Build query based on available columns
    const selectFields = columns.join(', ');
    
    let query = `SELECT ${selectFields} FROM ${tableName}`;
    
    const params: any[] = [];
    
    // Add status filter if status column exists and status is not "all"
    if (columns.includes('status') && status && status !== "all") {
      query += ` WHERE status = $1`;
      params.push(status);
    }
    
    // Add ordering - try common date columns
    if (columns.includes('created_at')) {
      query += ` ORDER BY created_at DESC`;
    } else if (columns.includes('submitted_at')) {
      query += ` ORDER BY submitted_at DESC`;
    } else if (columns.includes('date')) {
      query += ` ORDER BY date DESC`;
    } else if (columns.includes('id')) {
      query += ` ORDER BY id DESC`;
    }
    
    console.log("Executing query:", query);
    console.log("With params:", params);
    
    const result = await pool.query(query, params);
    
    console.log(`✅ Found ${result.rows.length} inquiries`);
    
    // Transform the data to match expected format
    const inquiries = result.rows.map((row) => {
      // Get the ID from the appropriate column
      const rowId = row.id || row.inquiry_id || row[Object.keys(row).find(key => key.toLowerCase().includes('id')) || 'id'];
      if (!rowId) {
        console.error("⚠️ Row missing ID:", row);
      }
      
      const inquiry: any = {
        _id: rowId ? String(rowId) : '',
      };
      
      // Map common fields
      if (columns.includes('name')) inquiry.name = row.name || '';
      if (columns.includes('email')) inquiry.email = row.email || '';
      if (columns.includes('phone')) inquiry.phone = row.phone || '';
      if (columns.includes('subject')) inquiry.subject = row.subject || '';
      if (columns.includes('message')) inquiry.message = row.message || '';
      // Always set status, default to 'new' if column doesn't exist or value is null
      inquiry.status = columns.includes('status') ? (row.status || 'new') : 'new';
      if (columns.includes('submitted_at')) inquiry.submittedAt = row.submitted_at;
      if (columns.includes('created_at')) inquiry.submittedAt = inquiry.submittedAt || row.created_at;
      if (columns.includes('date')) inquiry.submittedAt = inquiry.submittedAt || row.date;
      if (columns.includes('read_at')) inquiry.readAt = row.read_at || null;
      
      // Include all other fields as additional data
      inquiry.rawData = {};
      columns.forEach(col => {
        if (!['id', 'inquiry_id', 'name', 'email', 'phone', 'subject', 'message', 'status', 'submitted_at', 'created_at', 'date', 'read_at'].includes(col)) {
          inquiry.rawData[col] = row[col];
        }
      });
      
      return inquiry;
    });
    
    console.log("✅ Returning inquiries data");
    
    return NextResponse.json({ success: true, data: inquiries });
  } catch (error: any) {
    console.error("❌ Error fetching inquiries:", error);
    console.error("Error details:", {
      message: error.message,
      stack: error.stack,
      code: error.code
    });
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || "Failed to fetch inquiries",
        details: process.env.NODE_ENV === 'development' ? error.stack : undefined
      },
      { status: 500 }
    );
  }
}

