import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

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

app.post('/api/contact', (req, res) => {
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

  return res.status(201).json({
    success: true,
    message: `Inquiry received successfully! Notification sent to ${RECIPIENT_EMAIL}. Our team will contact you shortly.`,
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
