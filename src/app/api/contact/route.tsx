import { NextApiRequest, NextApiResponse } from "next";
import { NextRequest, NextResponse } from "next/server";
import { mailOptions, transporter } from "@/app/config/nodmailer";
import { pool, initializeDatabase } from "@/lib/db";


export const dynamic = 'force-dynamic';


interface ContactData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const CONTACT_MESSAGE_FIELDS: Record<keyof ContactData, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone Number",
  subject: "Subject",
  message: "Message",
};

const generateEmailContent = (data: ContactData) => {
  const stringData = Object.entries(data).reduce(
    (str, [key, val]) =>
    (str += `${CONTACT_MESSAGE_FIELDS[key as keyof ContactData]
      }: \n${val} \n \n`),
    ""
  );

  return {
    text: stringData,
    html: generateInquiryEmailTemplate(data),
  };
};

// Generate beautiful email template for new inquiry notification
function generateInquiryEmailTemplate(data: ContactData): string {
  const submissionDate = new Date().toLocaleDateString('en-US', {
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
  <title>New Contact Form Inquiry</title>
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
    
    .email-header .badge {
      display: inline-block;
      background-color: rgba(255, 255, 255, 0.2);
      color: #ffffff;
      padding: 6px 16px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-top: 12px;
    }
    
    .email-body {
      padding: 40px 30px;
    }
    
    .intro-text {
      color: #666666;
      font-size: 16px;
      line-height: 1.7;
      margin: 0 0 30px 0;
    }
    
    .info-card {
      background-color: #f8f9fa;
      border-left: 4px solid #667eea;
      border-radius: 6px;
      padding: 25px;
      margin-bottom: 20px;
    }
    
    .info-label {
      color: #667eea;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin: 0 0 8px 0;
      display: block;
    }
    
    .info-value {
      color: #333333;
      font-size: 16px;
      line-height: 1.6;
      margin: 0;
      word-break: break-word;
    }
    
    .message-card {
      background-color: #ffffff;
      border: 2px solid #e8e8e8;
      border-radius: 8px;
      padding: 25px;
      margin-top: 25px;
    }
    
    .message-text {
      color: #555555;
      font-size: 15px;
      line-height: 1.8;
      margin: 0;
      white-space: pre-wrap;
    }
    
    .divider {
      height: 1px;
      background: linear-gradient(to right, transparent, #e0e0e0, transparent);
      margin: 35px 0;
    }
    
    .meta-info {
      background-color: #fafafa;
      border: 1px solid #e8e8e8;
      border-radius: 6px;
      padding: 20px;
      margin-top: 25px;
    }
    
    .meta-row {
      font-size: 13px;
      color: #999999;
      margin-bottom: 8px;
    }
    
    .meta-row:last-child {
      margin-bottom: 0;
    }
    
    .action-button {
      display: inline-block;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: #ffffff !important;
      text-decoration: none;
      padding: 14px 28px;
      border-radius: 6px;
      font-weight: 600;
      font-size: 15px;
      margin-top: 25px;
      text-align: center;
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
      .info-card {
        padding: 20px;
      }
      .message-card {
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
              <h1>New Contact Form Inquiry</h1>
              <div class="badge">Action Required</div>
            </td>
          </tr>
          
          <!-- Body -->
          <tr>
            <td class="email-body">
              <p class="intro-text">
                You have received a new inquiry through your contact form. Please review the details below and respond accordingly.
              </p>
              
              <!-- Contact Information -->
              <div class="info-card">
                <span class="info-label">Name</span>
                <p class="info-value">${data.name}</p>
              </div>
              
              <div class="info-card">
                <span class="info-label">Email</span>
                <p class="info-value">
                  <a href="mailto:${data.email}" style="color: #667eea; text-decoration: none;">${data.email}</a>
                </p>
              </div>
              
              ${data.phone ? `
              <div class="info-card">
                <span class="info-label">Phone</span>
                <p class="info-value">
                  <a href="tel:${data.phone}" style="color: #667eea; text-decoration: none;">${data.phone}</a>
                </p>
              </div>
              ` : ''}
              
              <div class="info-card">
                <span class="info-label">Subject</span>
                <p class="info-value">${data.subject}</p>
              </div>
              
              <div class="divider"></div>
              
              <!-- Message -->
              <div class="message-card">
                <span class="info-label">Message</span>
                <p class="message-text">${data.message.replace(/\n/g, '<br>')}</p>
              </div>
              
              <!-- Meta Information -->
              <div class="meta-info">
                <div class="meta-row">
                  <strong>Submitted:</strong> ${submissionDate}
                </div>
                <div class="meta-row">
                  <strong>Status:</strong> New (Pending Review)
                </div>
              </div>
              
              <div style="text-align: center; margin-top: 30px;">
                <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/admin" class="action-button">
                  View in Admin Panel
                </a>
              </div>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td class="email-footer">
              <p class="footer-text">
                This is an automated notification from your contact form.<br>
                Please log in to your admin panel to manage this inquiry.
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

export const POST = async (request: NextRequest) => {
  try {
    const data = await request.json();
    
   
    if (!data || !data.name || !data.email || !data.phone || !data.subject || !data.message) {
      console.error("Missing required fields:", data);
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    
    if (!process.env.DATABASE_URL) {
      console.error("❌ DATABASE_URL environment variable is not set!");
      return NextResponse.json(
        { message: "Database configuration error. Please check server logs." },
        { status: 500 }
      );
    }

   
    console.log("🔄 Initializing database...");
    await initializeDatabase();
    console.log("✅ Database initialized");

   
    const existingSubmission = await pool.query(
      `SELECT id, subject, submitted_at, read_at, status
       FROM contact_submissions 
       WHERE email = $1 AND read_at IS NULL
       ORDER BY submitted_at DESC 
       LIMIT 1`,
      [data.email]
    );

    if (existingSubmission.rows.length > 0) {
      const existing = existingSubmission.rows[0];
      const submittedDate = new Date(existing.submitted_at).toLocaleDateString();
      console.log(`⚠️ Unread submission found for ${data.email} (ID: ${existing.id})`);
      
      return NextResponse.json(
        { 
          message: `You have an existing unread inquiry from ${submittedDate}. Please wait until your previous inquiry is reviewed before submitting a new one.`,
          code: 'DUPLICATE_SUBMISSION',
          existingSubmissionId: existing.id
        },
        { status: 409 } 
      );
    }

   
    const result = await pool.query(
      `INSERT INTO contact_submissions (name, email, phone, subject, message, status, submitted_at)
       VALUES ($1, $2, $3, $4, $5, $6, NOW())
       RETURNING id`,
      [data.name, data.email, data.phone, data.subject, data.message, 'new']
    );

    const submissionId = result.rows[0].id;
    console.log("✅ Submission saved to PostgreSQL with ID:", submissionId);

    try {
      if (process.env.EMAIL) {
        await transporter.sendMail({
          from: data.email,
          to: process.env.EMAIL,
          ...generateEmailContent(data),
          subject: data.subject,
        });
        console.log("✅ Email notification sent");
      } else {
        console.warn("⚠️ EMAIL environment variable not set, skipping email notification");
      }
    } catch (emailError: any) {
      console.error("⚠️ Failed to send email notification:", emailError);
      
    }
    
    return NextResponse.json({ 
      success: true, 
      id: submissionId,
      message: "Contact form submitted successfully" 
    });
  } catch (err: any) {
    console.error("❌ Error processing contact form:", err);
    console.error("Error details:", {
      message: err.message,
      stack: err.stack,
      code: err.code
    });
    return NextResponse.json({ 
      message: err.message || "Failed to process contact form. Please try again later." 
    }, { status: 500 });
  }
};