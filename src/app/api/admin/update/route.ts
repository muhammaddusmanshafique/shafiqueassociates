import { NextRequest, NextResponse } from "next/server";
import { pool, initializeDatabase } from "@/lib/db";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

export async function PUT(request: NextRequest) {
  try {
    await initializeDatabase();
    
    const body = await request.json();
    const id = body.id || body._id;
    const { name, email, phone, subject, message, status } = body;
    
    if (!id) {
      return NextResponse.json(
        { success: false, error: "Missing submission ID" },
        { status: 400 }
      );
    }

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { success: false, error: "Missing required fields (name, email, subject, message)" },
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

    // Validate status if provided
    if (status) {
      const validStatuses = ['new', 'read', 'replied', 'archived'];
      if (!validStatuses.includes(status)) {
        return NextResponse.json(
          { success: false, error: "Invalid status value" },
          { status: 400 }
        );
      }
    }

    // Check if submission exists
    const checkResult = await pool.query(
      'SELECT id FROM contact_submissions WHERE id = $1',
      [submissionId]
    );

    if (checkResult.rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "Submission not found" },
        { status: 404 }
      );
    }

    // Update the submission
    const updateFields = [];
    const params: any[] = [];
    let paramIndex = 1;

    updateFields.push(`name = $${paramIndex++}`);
    params.push(name);

    updateFields.push(`email = $${paramIndex++}`);
    params.push(email);

    if (phone !== undefined) {
      updateFields.push(`phone = $${paramIndex++}`);
      params.push(phone || null);
    }

    updateFields.push(`subject = $${paramIndex++}`);
    params.push(subject);

    updateFields.push(`message = $${paramIndex++}`);
    params.push(message);

    if (status) {
      updateFields.push(`status = $${paramIndex++}`);
      params.push(status);
    }

    updateFields.push(`updated_at = NOW()`);

    params.push(submissionId);
    const query = `UPDATE contact_submissions SET ${updateFields.join(', ')} WHERE id = $${paramIndex}`;

    const result = await pool.query(query, params);
    
    if (result.rowCount === 0) {
      return NextResponse.json(
        { success: false, error: "Failed to update submission" },
        { status: 500 }
      );
    }
    
    console.log(`✅ Submission ${submissionId} updated successfully`);
    
    return NextResponse.json({ 
      success: true,
      message: "Submission updated successfully"
    });
  } catch (error: any) {
    console.error("Error updating submission:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update submission" },
      { status: 500 }
    );
  }
}

