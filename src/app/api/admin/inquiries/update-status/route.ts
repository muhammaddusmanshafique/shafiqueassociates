import { NextRequest, NextResponse } from "next/server";
import { pool, initializeDatabase } from "@/lib/db";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

export async function PATCH(request: NextRequest) {
  try {
    await initializeDatabase();
    
    const body = await request.json();
    const id = body.id || body._id;
    const { status, readAt } = body;
    
    if (!id || !status) {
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

    // Validate status
    const validStatuses = ['new', 'read', 'replied', 'archived'];
    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        { success: false, error: "Invalid status value" },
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

    // Check if status column exists
    const statusColumnCheck = await pool.query(`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = $1
      AND table_schema = 'public'
      AND column_name = 'status';
    `, [tableName]);

    const hasStatusColumn = statusColumnCheck.rows.length > 0;

    // Check if updated_at column exists
    const updatedAtColumnCheck = await pool.query(`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = $1
      AND table_schema = 'public'
      AND column_name = 'updated_at';
    `, [tableName]);

    const hasUpdatedAtColumn = updatedAtColumnCheck.rows.length > 0;

    // Check if read_at column exists
    const readAtColumnCheck = await pool.query(`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = $1
      AND table_schema = 'public'
      AND column_name = 'read_at';
    `, [tableName]);

    const hasReadAtColumn = readAtColumnCheck.rows.length > 0;

    if (!hasStatusColumn) {
      // If status column doesn't exist, we need to add it
      try {
        await pool.query(`ALTER TABLE ${tableName} ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT 'new'`);
        console.log(`✅ Added status column to ${tableName}`);
      } catch (alterError: any) {
        console.error("Error adding status column:", alterError);
        // Continue anyway, might already exist
      }
    }

    // Build the update query
    let query = `UPDATE ${tableName} SET status = $1`;
    const params: any[] = [status];
    let paramIndex = 2;

    if (hasUpdatedAtColumn) {
      query += `, updated_at = NOW()`;
    }

    if (status === "read" && hasReadAtColumn) {
      if (readAt !== undefined) {
        query += `, read_at = $${paramIndex}`;
        params.push(readAt);
        paramIndex++;
      } else {
        query += `, read_at = NOW()`;
      }
    }

    query += ` WHERE ${idColumn} = $${paramIndex}`;
    params.push(inquiryId);

    console.log(`Executing query: ${query} with params:`, params);

    const result = await pool.query(query, params);
    
    if (result.rowCount === 0) {
      return NextResponse.json(
        { success: false, error: "Inquiry not found" },
        { status: 404 }
      );
    }
    
    console.log(`✅ Inquiry ${inquiryId} status updated to ${status}`);
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Error updating inquiry status:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update status" },
      { status: 500 }
    );
  }
}

