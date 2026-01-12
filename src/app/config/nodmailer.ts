import nodemailer from "nodemailer";

const email = process.env.EMAIL;
const pass = process.env.EMAIL_PASS;

// Validate email configuration
if (!email || !pass) {
  console.warn("⚠️ Email configuration missing. EMAIL or EMAIL_PASS environment variables are not set.");
  console.warn("⚠️ Email functionality will not work until these are configured.");
}

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: email,
    pass: pass,
  },
});

// Verify transporter configuration
if (email && pass) {
  transporter.verify((error, success) => {
    if (error) {
      console.error("❌ Email transporter verification failed:", error);
    } else {
      console.log("✅ Email transporter is ready to send messages");
    }
  });
}

export const mailOptions = {
  from: email,
  to: email,
};