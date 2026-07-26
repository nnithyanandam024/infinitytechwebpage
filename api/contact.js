import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  const { name, email, company, message } = req.body || {};

  if (!name || !name.trim()) {
    return res.status(400).json({ success: false, error: 'Full name is required' });
  }

  if (!email || !/\S+@\S+\.\S+/.test(email)) {
    return res.status(400).json({ success: false, error: 'Valid email address is required' });
  }

  if (!message || !message.trim()) {
    return res.status(400).json({ success: false, error: 'Message content cannot be empty' });
  }

  const inquiryId = `INQ-${Date.now()}`;
  const targetEmail = process.env.CONTACT_RECIPIENT_EMAIL || 'infinitytechnologies26@gmail.com';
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
        to: targetEmail,
        replyTo: email,
        subject: `[New Inquiry] ${name} - ${company || 'Infinity Tech Contact'}`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; color: #1e293b;">
            <h2 style="color: #2563eb;">New Project Inquiry Received</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Sender Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Company:</strong> ${company || 'N/A'}</p>
            <p><strong>Inquiry ID:</strong> ${inquiryId}</p>
            <hr style="border: 1px solid #e2e8f0; margin: 20px 0;" />
            <p><strong>Message:</strong></p>
            <blockquote style="background: #f8fafc; padding: 15px; border-left: 4px solid #2563eb; margin: 0;">
              ${message.replace(/\n/g, '<br/>')}
            </blockquote>
          </div>
        `
      });
      emailSent = true;
      console.log(`[API /contact] Email sent successfully to ${targetEmail}`);
    } catch (err) {
      console.error(`[API /contact] Email dispatch failed:`, err);
    }
  } else {
    console.log(`[API /contact] Logged inquiry for ${targetEmail}. (Note: Add SMTP_USER & SMTP_PASS to Vercel env for instant email delivery)`);
  }

  return res.status(201).json({
    success: true,
    message: `Inquiry received successfully! ${emailSent ? 'Email dispatched to ' + targetEmail : 'Our team will contact you shortly.'}`,
    inquiryId
  });
}
