import { NextRequest, NextResponse } from "next/server";
import { pool, initializeDatabase } from "@/lib/db";
import { transporter } from "@/app/config/nodmailer";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

// Generate beautiful email template for inquiry reply
function generateReplyEmailTemplate({
  recipientName,
  replyMessage,
  originalSubject,
  originalMessage,
  originalName,
  originalEmail,
  originalPhone,
  submittedDate
}: {
  recipientName: string;
  replyMessage: string;
  originalSubject: string;
  originalMessage: string;
  originalName: string;
  originalEmail: string;
  originalPhone: string;
  submittedDate: string;
}): string {
  const formattedDate = new Date(submittedDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Reply to Your Inquiry</title>
  <style>
    /* Reset styles */
    body, table, td, a {
      -webkit-text-size-adjust: 100%;
      -ms-text-size-adjust: 100%;
    }
    table {
      border-collapse: collapse !important;
    }
    body {
      margin: 0 !important;
      padding: 0 !important;
      width: 100% !important;
      background-color: #f4f4f4;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    }
    
    /* Container styles */
    .email-wrapper {
      max-width: 600px;
      margin: 0 auto;
      background-color: #ffffff;
    }
    
    .email-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 40px 30px;
      text-align: center;
    }
    
    .email-header h1 {
      color: #ffffff;
      margin: 0;
      font-size: 28px;
      font-weight: 600;
      letter-spacing: -0.5px;
    }
    
    .email-body {
      padding: 40px 30px;
    }
    
    .greeting {
      color: #333333;
      font-size: 18px;
      font-weight: 500;
      margin: 0 0 20px 0;
      line-height: 1.5;
    }
    
    .reply-content {
      background-color: #f8f9fa;
      border-left: 4px solid #667eea;
      padding: 20px;
      margin: 25px 0;
      border-radius: 4px;
    }
    
    .reply-text {
      color: #333333;
      font-size: 16px;
      line-height: 1.7;
      margin: 0;
      white-space: pre-wrap;
    }
    
    .divider {
      height: 1px;
      background: linear-gradient(to right, transparent, #e0e0e0, transparent);
      margin: 35px 0;
    }
    
    .original-inquiry {
      background-color: #fafafa;
      border: 1px solid #e8e8e8;
      border-radius: 8px;
      padding: 25px;
      margin-top: 30px;
    }
    
    .section-title {
      color: #667eea;
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin: 0 0 20px 0;
    }
    
    .info-row {
      margin-bottom: 12px;
      font-size: 14px;
      color: #666666;
    }
    
    .info-label {
      font-weight: 600;
      color: #333333;
      display: inline-block;
      min-width: 80px;
    }
    
    .original-message {
      background-color: #ffffff;
      border: 1px solid #e8e8e8;
      border-radius: 6px;
      padding: 18px;
      margin-top: 15px;
    }
    
    .original-message-text {
      color: #555555;
      font-size: 15px;
      line-height: 1.6;
      margin: 0;
      white-space: pre-wrap;
    }
    
    .email-footer {
      background-color: #f8f9fa;
      padding: 30px;
      text-align: center;
      border-top: 1px solid #e8e8e8;
    }
    
    .footer-text {
      color: #999999;
      font-size: 13px;
      line-height: 1.6;
      margin: 0;
    }
    
    .footer-text strong {
      color: #667eea;
    }
    
    /* Responsive styles */
    @media only screen and (max-width: 600px) {
      .email-body {
        padding: 30px 20px;
      }
      .email-header {
        padding: 30px 20px;
      }
      .email-header h1 {
        font-size: 24px;
      }
      .reply-content {
        padding: 15px;
      }
      .original-inquiry {
        padding: 20px;
      }
    }
  </style>
</head>
<body>
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
    <tr>
      <td style="padding: 20px 0;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" class="email-wrapper">
          <!-- Header -->
          <tr>
            <td class="email-header">
              <h1>Reply to Your Inquiry</h1>
            </td>
          </tr>
          
          <!-- Body -->
          <tr>
            <td class="email-body">
              <p class="greeting">Dear ${recipientName},</p>
              
              <p style="color: #666666; font-size: 16px; line-height: 1.7; margin: 0 0 25px 0;">
                Thank you for reaching out to us. We have received your inquiry and are pleased to provide you with the following response:
              </p>
              
              <div class="reply-content">
                <p class="reply-text">${replyMessage.replace(/\n/g, '<br>')}</p>
              </div>
              
              <div class="divider"></div>
              
              <!-- Original Inquiry Details -->
              <div class="original-inquiry">
                <h3 class="section-title">Your Original Inquiry</h3>
                
                <div class="info-row">
                  <span class="info-label">Subject:</span>
                  <span>${originalSubject}</span>
                </div>
                
                <div class="info-row">
                  <span class="info-label">Date:</span>
                  <span>${formattedDate}</span>
                </div>
                
                <div class="info-row">
                  <span class="info-label">From:</span>
                  <span>${originalName} (${originalEmail})</span>
                </div>
                
                ${originalPhone && originalPhone !== 'Not provided' ? `
                <div class="info-row">
                  <span class="info-label">Phone:</span>
                  <span>${originalPhone}</span>
                </div>
                ` : ''}
                
                <div class="original-message">
                  <p class="original-message-text">${originalMessage.replace(/\n/g, '<br>')}</p>
                </div>
              </div>
              
              <p style="color: #666666; font-size: 15px; line-height: 1.7; margin: 30px 0 0 0;">
                If you have any further questions or need additional assistance, please don't hesitate to contact us. We're here to help!
              </p>
              
              <p style="color: #666666; font-size: 15px; line-height: 1.7; margin: 20px 0 0 0;">
                Best regards,<br>
                <strong style="color: #333333;">M. Shafique Associates</strong>
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td class="email-footer">
              <p class="footer-text">
                This is an automated response to your inquiry. Please do not reply directly to this email.<br>
                If you need to contact us, please use our <strong>contact form</strong> on our website.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

export async function POST(request: NextRequest) {
  try {
    console.log("📧 Reply request received");
    
    // Check email configuration
    if (!process.env.EMAIL || !process.env.EMAIL_PASS) {
      console.error("❌ Email configuration missing. EMAIL or EMAIL_PASS not set.");
      return NextResponse.json(
        { success: false, error: "Email configuration is missing. Please configure EMAIL and EMAIL_PASS environment variables." },
        { status: 500 }
      );
    }

    await initializeDatabase();
    console.log("✅ Database initialized");
    
    const body = await request.json();
    console.log("📦 Request body:", JSON.stringify(body));
    
    const id = body.id || body._id;
    const { replyMessage, recipientEmail, recipientName, subject } = body;
    
    if (!id || !replyMessage || !recipientEmail) {
      console.error("❌ Missing required fields:", { id, replyMessage: !!replyMessage, recipientEmail });
      return NextResponse.json(
        { success: false, error: "Missing required fields (id, replyMessage, recipientEmail)" },
        { status: 400 }
      );
    }

    // Convert ID to integer, handling both string and number formats
    const submissionId = typeof id === 'string' ? parseInt(id, 10) : id;
    
    if (isNaN(submissionId)) {
      console.error("❌ Invalid submission ID:", id);
      return NextResponse.json(
        { success: false, error: "Invalid submission ID format" },
        { status: 400 }
      );
    }

    console.log(`🔍 Looking up submission ${submissionId}...`);

    // Get the submission
    const submissionResult = await pool.query(
      'SELECT * FROM contact_submissions WHERE id = $1',
      [submissionId]
    );

    if (submissionResult.rows.length === 0) {
      console.error(`❌ Submission not found: ${submissionId}`);
      return NextResponse.json(
        { success: false, error: "Submission not found" },
        { status: 404 }
      );
    }

    const submission = submissionResult.rows[0];
    console.log(`✅ Found submission ${submissionId} for ${submission.email}`);
    
    // Create beautiful email template
    const emailContent = generateReplyEmailTemplate({
      recipientName: recipientName || submission.name,
      replyMessage: replyMessage,
      originalSubject: subject || submission.subject,
      originalMessage: submission.message,
      originalName: submission.name,
      originalEmail: submission.email,
      originalPhone: submission.phone || 'Not provided',
      submittedDate: submission.submitted_at || new Date().toISOString()
    });

    console.log(`📤 Sending email to ${recipientEmail}...`);
    
    try {
      await transporter.sendMail({
        from: process.env.EMAIL,
        to: recipientEmail,
        subject: `Re: ${subject || submission.subject}`,
        html: emailContent,
      });
      console.log(`✅ Email sent successfully to ${recipientEmail}`);
    } catch (emailError: any) {
      console.error("❌ Error sending email:", emailError);
      console.error("Email error details:", {
        message: emailError.message,
        code: emailError.code,
        response: emailError.response,
        responseCode: emailError.responseCode
      });
      
      // Return detailed error for debugging
      let errorMessage = "Failed to send email";
      if (emailError.code === 'EAUTH') {
        errorMessage = "Email authentication failed. Please check your EMAIL and EMAIL_PASS credentials.";
      } else if (emailError.code === 'ECONNECTION') {
        errorMessage = "Failed to connect to email server. Please check your internet connection.";
      } else if (emailError.message) {
        errorMessage = `Email error: ${emailError.message}`;
      }
      
      return NextResponse.json(
        { success: false, error: errorMessage, details: process.env.NODE_ENV === 'development' ? emailError.message : undefined },
        { status: 500 }
      );
    }

    // Save reply to database
    console.log(`💾 Saving reply to database...`);
    await pool.query(
      `INSERT INTO contact_replies (submission_id, message, sent_at, sent_by)
       VALUES ($1, $2, NOW(), 'Admin')`,
      [submissionId, replyMessage]
    );
    console.log(`✅ Reply saved to database`);

    // Update submission status to replied
    await pool.query(
      `UPDATE contact_submissions SET status = 'replied', updated_at = NOW() WHERE id = $1`,
      [submissionId]
    );
    console.log(`✅ Submission status updated to 'replied'`);
    
    console.log(`✅ Reply process completed for submission ${submissionId}`);
    
    return NextResponse.json({ 
      success: true,
      message: "Reply sent successfully"
    });
  } catch (error: any) {
    console.error("❌ Error sending reply:", error);
    console.error("Error details:", {
      name: error.name,
      message: error.message,
      code: error.code,
      stack: error.stack
    });
    
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || "Failed to send reply",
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