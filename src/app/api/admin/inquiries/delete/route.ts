import { NextRequest, NextResponse } from "next/server";
import { pool, initializeDatabase } from "@/lib/db";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

export async function DELETE(request: NextRequest) {
  try {
    console.log("🗑️ Delete inquiry request received");
    
    // Initialize database connection
    await initializeDatabase();
    console.log("✅ Database initialized for delete operation");
    
    // Parse request body
    let body: any = {};
    try {
      const bodyText = await request.text();
      console.log("📦 Raw request body:", bodyText);
      
      if (bodyText && bodyText.trim() !== '') {
        body = JSON.parse(bodyText);
        console.log("✅ Parsed request body:", JSON.stringify(body));
      } else {
        // Try to get ID from URL params as fallback
        const url = new URL(request.url);
        const idParam = url.searchParams.get('id');
        if (idParam) {
          body = { id: idParam };
          console.log("📦 Using ID from URL params:", idParam);
        }
      }
    } catch (parseError: any) {
      console.error("❌ Error parsing request body:", parseError);
      // Try URL params as fallback
      const url = new URL(request.url);
      const idParam = url.searchParams.get('id');
      if (idParam) {
        body = { id: idParam };
        console.log("📦 Using ID from URL params (fallback):", idParam);
      } else {
        return NextResponse.json(
          { success: false, error: `Invalid request body: ${parseError.message}` },
          { 
            status: 400,
            headers: { 'Content-Type': 'application/json' }
          }
        );
      }
    }
    
    const id = body?.id || body?._id;
    
    console.log(`🔍 Received ID: ${id}, Type: ${typeof id}, Body:`, JSON.stringify(body));
    
    if (id === undefined || id === null || id === '') {
      console.error("❌ Missing inquiry ID. Body:", JSON.stringify(body));
      return NextResponse.json(
        { 
          success: false, 
          error: "Missing inquiry ID in request",
          receivedBody: body 
        },
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    // Convert ID to integer - handle various formats
    let inquiryId: number;
    if (typeof id === 'string') {
      const trimmedId = id.trim();
      if (trimmedId === '') {
        return NextResponse.json(
          { success: false, error: "Inquiry ID cannot be empty" },
          { 
            status: 400,
            headers: { 'Content-Type': 'application/json' }
          }
        );
      }
      inquiryId = parseInt(trimmedId, 10);
    } else if (typeof id === 'number') {
      inquiryId = id;
    } else {
      console.error(`❌ Invalid ID type: ${typeof id}, value: ${id}`);
      return NextResponse.json(
        { 
          success: false, 
          error: `Invalid ID type: ${typeof id}. Expected string or number.`,
          receivedId: id
        },
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }
    
    console.log(`🔍 Attempting to delete inquiry ID: ${inquiryId} (original: ${id})`);
    
    if (isNaN(inquiryId)) {
      console.error(`❌ Invalid inquiry ID: ${id} -> ${inquiryId} (NaN)`);
      return NextResponse.json(
        { 
          success: false, 
          error: `Invalid inquiry ID format: "${id}". ID must be a valid number.`,
          receivedId: id
        },
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }
    
    if (inquiryId <= 0) {
      console.error(`❌ Invalid inquiry ID: ${inquiryId} (must be > 0)`);
      return NextResponse.json(
        { 
          success: false, 
          error: `Invalid inquiry ID: ${inquiryId}. ID must be greater than 0.`,
          receivedId: id,
          parsedId: inquiryId
        },
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }
    
    if (!Number.isInteger(inquiryId)) {
      console.error(`❌ Invalid inquiry ID: ${inquiryId} (must be integer)`);
      return NextResponse.json(
        { 
          success: false, 
          error: `Invalid inquiry ID: ${inquiryId}. ID must be an integer.`,
          receivedId: id,
          parsedId: inquiryId
        },
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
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
    console.log(`📋 Using ID column: ${idColumn}`);

    // Check if the inquiry exists
    console.log(`🔍 Checking if inquiry ${inquiryId} exists...`);
    const checkQuery = `SELECT ${idColumn} FROM ${tableName} WHERE ${idColumn} = $1`;
    const checkResult = await pool.query(checkQuery, [inquiryId]);

    if (checkResult.rows.length === 0) {
      console.error(`❌ Inquiry not found with ID: ${inquiryId}`);
      return NextResponse.json(
        { success: false, error: `Inquiry not found with ID: ${inquiryId}` },
        { status: 404 }
      );
    }

    console.log(`✅ Found inquiry ${inquiryId}`);

    // Delete the inquiry
    console.log(`🗑️ Executing DELETE query for ID: ${inquiryId}`);
    const deleteQuery = `DELETE FROM ${tableName} WHERE ${idColumn} = $1 RETURNING ${idColumn}`;
    const deleteResult = await pool.query(deleteQuery, [inquiryId]);

    console.log(`📊 Delete result:`, deleteResult.rows);

    if (deleteResult.rows.length === 0) {
      console.error(`❌ Delete query returned no rows for ID: ${inquiryId}`);
      return NextResponse.json(
        { success: false, error: "Failed to delete inquiry - no rows affected" },
        { status: 500 }
      );
    }

    const deletedInquiry = deleteResult.rows[0];
    console.log(`✅ Successfully deleted inquiry ${deletedInquiry[idColumn]}`);
    
    return NextResponse.json({ 
      success: true,
      message: "Inquiry deleted successfully",
      deletedId: deletedInquiry[idColumn]
    }, {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error("❌ Error deleting inquiry:", error);
    console.error("Error details:", {
      name: error.name,
      message: error.message,
      code: error.code,
      stack: error.stack
    });
    
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || "Failed to delete inquiry",
        details: process.env.NODE_ENV === 'development' ? {
          message: error.message,
          code: error.code,
          stack: error.stack
        } : undefined
      },
      { 
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
}

