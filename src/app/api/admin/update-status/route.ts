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
    const submissionId = typeof id === 'string' ? parseInt(id, 10) : id;
    
    if (isNaN(submissionId)) {
      return NextResponse.json(
        { success: false, error: "Invalid submission ID format" },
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

    let query = `UPDATE contact_submissions SET status = $1, updated_at = NOW()`;
    const params: any[] = [status];
    let paramIndex = 2;

    if (status === "read" && readAt !== undefined) {
      query += `, read_at = $${paramIndex}`;
      params.push(readAt);
      paramIndex++;
    } else if (status === "read") {
      query += `, read_at = NOW()`;
    }

    query += ` WHERE id = $${paramIndex}`;
    params.push(submissionId);

    const result = await pool.query(query, params);
    
    if (result.rowCount === 0) {
      return NextResponse.json(
        { success: false, error: "Submission not found" },
        { status: 404 }
      );
    }
    
    console.log(`✅ Submission ${submissionId} status updated to ${status}`);
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Error updating status:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update status" },
      { status: 500 }
    );
  }
}