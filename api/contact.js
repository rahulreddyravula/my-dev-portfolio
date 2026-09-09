/**
 * Vercel Serverless Function for Portfolio Contact Form
 * Handles /api/contact requests directly on Vercel deployments.
 */
export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  try {
    const { name, email, subject, message, website } = req.body || {};

    // 1. Honeypot check
    if (website) {
      return res.status(200).json({
        success: true,
        message: 'Message sent successfully.'
      });
    }

    // 2. Validation checks
    if (!name || name.trim().length < 3) {
      return res.status(400).json({ success: false, message: 'Name must be at least 3 characters.' });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }
    if (!subject || subject.trim().length < 3) {
      return res.status(400).json({ success: false, message: 'Subject must be at least 3 characters.' });
    }
    if (!message || message.trim().length < 10) {
      return res.status(400).json({ success: false, message: 'Message must be at least 10 characters.' });
    }

    const recipient = process.env.RECIPIENT_EMAIL || 'ravularahulreddy2002@gmail.com';

    // 3. Forward email to FormSubmit
    const response = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        _replyto: email.trim(),
        _subject: `📬 Portfolio Contact: ${subject.trim()} (from ${name.trim()})`,
        Subject: subject.trim(),
        Message: message.trim(),
        _template: 'table',
        _captcha: 'false'
      })
    });

    const result = await response.json();

    return res.status(200).json({
      success: true,
      message: 'Thank you! Your message has been sent successfully.',
      details: result
    });
  } catch (error) {
    console.error('Error handling contact form in Vercel function:', error);
    return res.status(500).json({
      success: false,
      message: 'Unable to send your message right now. Please try again later.'
    });
  }
}
