import { NextRequest, NextResponse } from "next/server";
import { pool, initializeDatabase } from "@/lib/db";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    console.log("🔄 Fetching submissions from database...");
    
    // Initialize database connection
    await initializeDatabase();
    console.log("✅ Database initialized");
    
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get("status") || "all";
    
    console.log(`📊 Fetching submissions with status: ${status}`);
    
    let query = `SELECT cs.*, 
      (SELECT json_agg(json_build_object(
        'message', cr.message,
        'sentAt', cr.sent_at,
        'sentBy', cr.sent_by
      )) 
      FROM contact_replies cr 
      WHERE cr.submission_id = cs.id) as replies
      FROM contact_submissions cs`;
    
    const params: any[] = [];
    if (status && status !== "all") {
      query += ` WHERE cs.status = $1`;
      params.push(status);
    }
    
    query += ` ORDER BY cs.submitted_at DESC`;

    console.log("Executing query:", query);
    console.log("With params:", params);
    
    const result = await pool.query(query, params);
    
    console.log(`✅ Found ${result.rows.length} submissions`);
    
    // Transform the data to match expected format
    const submissions = result.rows.map((row) => ({
      _id: row.id.toString(),
      name: row.name,
      email: row.email,
      phone: row.phone || "",
      subject: row.subject,
      message: row.message,
      status: row.status || "new",
      submittedAt: row.submitted_at,
      readAt: row.read_at || null,
      replies: row.replies || [],
    }));
    
    console.log("✅ Returning submissions data");
    
    return NextResponse.json({ success: true, data: submissions });
  } catch (error: any) {
    console.error("❌ Error fetching submissions:", error);
    console.error("Error details:", {
      message: error.message,
      stack: error.stack,
      code: error.code
    });
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || "Failed to fetch submissions",
        details: process.env.NODE_ENV === 'development' ? error.stack : undefined
      },
      { status: 500 }
    );
  }
}