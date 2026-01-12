import { NextRequest, NextResponse } from "next/server";
import { pool, initializeDatabase } from "@/lib/db";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

export async function DELETE(request: NextRequest) {
  try {
    console.log("🗑️ Delete request received");
    
    // Initialize database connection
    await initializeDatabase();
    console.log("✅ Database initialized for delete operation");
    
    // Parse request - use URL params for DELETE requests (most reliable)
    const url = new URL(request.url);
    const idParam = url.searchParams.get('id');
    
    let id: string | number | null = idParam;
    
    // Try to get ID from URL params first (most reliable for DELETE)
    if (idParam) {
      console.log("📦 Using ID from URL params:", idParam);
      id = idParam;
    } else {
      // Fallback: try to read from request body (but this can be problematic for DELETE)
      try {
        const contentType = request.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
          try {
            const body = await request.json();
            console.log("✅ Parsed request body as JSON:", JSON.stringify(body));
            id = body?.id || body?._id || null;
          } catch (jsonError: any) {
            console.error("❌ Error parsing JSON body:", jsonError.message);
            // Don't throw, just log - URL param should be primary method
          }
        }
      } catch (parseError: any) {
        console.error("❌ Error reading request body:", parseError.message);
        // Continue - we'll check if id is null below
      }
    }
    
    console.log("🔍 Extracted ID:", id, "Type:", typeof id);
    
    if (!id && id !== 0 && id !== '0') {
      console.error("❌ Missing submission ID. URL param:", idParam);
      return NextResponse.json(
        { success: false, error: "Missing submission ID in request. Please provide an ID in the URL parameter." },
        { status: 400 }
      );
    }

    // Convert ID to integer
    let submissionId: number;
    if (typeof id === 'string') {
      const trimmedId = id.trim();
      if (trimmedId === '') {
        console.error(`❌ Empty string ID`);
        return NextResponse.json(
          { success: false, error: "Invalid submission ID: empty string" },
          { status: 400 }
        );
      }
      submissionId = parseInt(trimmedId, 10);
    } else if (typeof id === 'number') {
      submissionId = id;
    } else {
      console.error(`❌ Invalid ID type: ${typeof id}, value: ${id}`);
      return NextResponse.json(
        { success: false, error: `Invalid ID type: ${typeof id}. Expected string or number.` },
        { status: 400 }
      );
    }
    
    console.log(`🔍 Attempting to delete submission ID: ${submissionId} (original: ${id})`);
    
    if (isNaN(submissionId) || submissionId <= 0 || !Number.isInteger(submissionId)) {
      console.error(`❌ Invalid submission ID: ${id} -> ${submissionId}`);
      return NextResponse.json(
        { success: false, error: `Invalid submission ID format: "${id}". Must be a positive integer.` },
        { status: 400 }
      );
    }

    // Check if the submission exists
    console.log(`🔍 Checking if submission ${submissionId} exists...`);
    const checkResult = await pool.query(
      'SELECT id, name, email FROM contact_submissions WHERE id = $1',
      [submissionId]
    );

    if (checkResult.rows.length === 0) {
      console.error(`❌ Submission not found with ID: ${submissionId}`);
      return NextResponse.json(
        { success: false, error: `Submission not found with ID: ${submissionId}` },
        { status: 404 }
      );
    }

    const submission = checkResult.rows[0];
    console.log(`✅ Found submission ${submissionId} (${submission.name})`);

    // Delete the submission (CASCADE will also delete related replies)
    console.log(`🗑️ Executing DELETE query for ID: ${submissionId}`);
    const deleteResult = await pool.query(
      'DELETE FROM contact_submissions WHERE id = $1 RETURNING id, name',
      [submissionId]
    );

    console.log(`📊 Delete result:`, deleteResult.rows);

    if (deleteResult.rows.length === 0) {
      console.error(`❌ Delete query returned no rows for ID: ${submissionId}`);
      return NextResponse.json(
        { success: false, error: "Failed to delete submission - no rows affected" },
        { status: 500 }
      );
    }

    const deletedSubmission = deleteResult.rows[0];
    console.log(`✅ Successfully deleted submission ${deletedSubmission.id} (${deletedSubmission.name})`);
    
    return NextResponse.json({ 
      success: true,
      message: "Submission deleted successfully",
      deletedId: deletedSubmission.id
    });
  } catch (error: any) {
    console.error("❌ Error deleting submission:", error);
    console.error("Error details:", {
      name: error.name,
      message: error.message,
      code: error.code,
      stack: error.stack
    });
    
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || "Failed to delete submission",
        details: process.env.NODE_ENV === 'development' ? {
          message: error.message,
          code: error.code,
          stack: error.stack
        } : undefined
      },
      { status: 500 }
    );
  }
}

