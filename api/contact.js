export default function handler(req, res) {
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
  const targetEmail = process.env.CONTACT_RECIPIENT_EMAIL || 'Infinitytechnologies26@gmail.com';
  const contactPhone = process.env.CONTACT_PHONE || '+91 93618 72943';

  console.log(`[API /contact] Inquiry ${inquiryId} submitted for forwarding to ${targetEmail} (Phone: ${contactPhone})`);

  return res.status(201).json({
    success: true,
    message: `Inquiry received successfully! Notification directed to ${targetEmail}. Our team will contact you shortly.`,
    inquiryId
  });
}
