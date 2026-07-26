import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory store for demo inquiries
const inquiries = [];

// Health Check API
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Infinity Technologies API Server is running',
    timestamp: new Date().toISOString()
  });
});

// Contact Form Submission API Endpoint
const RECIPIENT_EMAIL = process.env.CONTACT_RECIPIENT_EMAIL || 'infinitytechnologies26@gmail.com';
const CONTACT_PHONE = process.env.CONTACT_PHONE || '+91 93618 72943';

app.post('/api/contact', async (req, res) => {
  const { name, email, company, message } = req.body;

  // Input validation
  if (!name || !name.trim()) {
    return res.status(400).json({ success: false, error: 'Full name is required' });
  }

  if (!email || !/\S+@\S+\.\S+/.test(email)) {
    return res.status(400).json({ success: false, error: 'Valid email address is required' });
  }

  if (!message || !message.trim()) {
    return res.status(400).json({ success: false, error: 'Message content cannot be empty' });
  }

  const newInquiry = {
    id: `INQ-${Date.now()}`,
    name: name.trim(),
    email: email.trim(),
    company: company ? company.trim() : 'N/A',
    message: message.trim(),
    targetEmail: RECIPIENT_EMAIL,
    contactPhone: CONTACT_PHONE,
    createdAt: new Date().toISOString()
  };

  inquiries.push(newInquiry);
  console.log(`[API /contact] New Inquiry Received for ${RECIPIENT_EMAIL}:`, newInquiry);

  const smtpUser = process.env.SMTP_USER || process.env.GMAIL_USER;
  const smtpPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;
  let emailSent = false;

  if (smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: process.env.SMTP_SECURE === 'true',
        auth: { user: smtpUser, pass: smtpPass }
      });

      await transporter.sendMail({
        from: `"Infinity Tech Website" <${smtpUser}>`,
        to: RECIPIENT_EMAIL,
        replyTo: email,
        subject: `[New Inquiry] ${name} - ${company || 'Infinity Tech Contact'}`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; color: #1e293b;">
            <h2 style="color: #2563eb;">New Project Inquiry Received</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Sender Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Company:</strong> ${company || 'N/A'}</p>
            <p><strong>Inquiry ID:</strong> ${newInquiry.id}</p>
            <hr style="border: 1px solid #e2e8f0; margin: 20px 0;" />
            <p><strong>Message:</strong></p>
            <blockquote style="background: #f8fafc; padding: 15px; border-left: 4px solid #2563eb; margin: 0;">
              ${message.replace(/\n/g, '<br/>')}
            </blockquote>
          </div>
        `
      });
      emailSent = true;
      console.log(`[API /contact] Email sent successfully to ${RECIPIENT_EMAIL}`);
    } catch (err) {
      console.error(`[API /contact] Failed to dispatch email via Nodemailer:`, err);
    }
  }

  return res.status(201).json({
    success: true,
    message: `Inquiry received successfully! ${emailSent ? 'Email notification sent to ' + RECIPIENT_EMAIL : 'Our team will contact you shortly.'}`,
    inquiryId: newInquiry.id
  });
});

// Serve frontend static build files in production mode
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

// Fallback all SPA routes to dist/index.html to ensure clean UI & CSS loading across all pages
app.use((req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Infinity Technologies Server listening on port ${PORT}`);
  console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
});
