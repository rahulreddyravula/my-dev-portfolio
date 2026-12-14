/**
 * Vercel Serverless Function for Portfolio Contact Form
 * Handles /api/contact requests directly on Vercel deployments.
 */
export default async function handler(req, res) {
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
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const { website } = body;

    // 1. Honeypot check
    if (typeof website === 'string' && website.trim().length > 0) {
      return res.status(200).json({
        success: true,
        message: 'Message sent successfully.',
      });
    }

    // 2. Safe string normalization & validation checks
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || name.length < 3) {
      return res.status(400).json({ success: false, message: 'Name must be at least 3 characters.' });
    }
    if (!email || !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }
    if (!subject || subject.length < 3) {
      return res.status(400).json({ success: false, message: 'Subject must be at least 3 characters.' });
    }
    if (!message || message.length < 10) {
      return res.status(400).json({ success: false, message: 'Message must be at least 10 characters.' });
    }
    if (message.length > 2000) {
      return res.status(400).json({ success: false, message: 'Message cannot exceed 2000 characters.' });
    }

    const recipient = process.env.RECIPIENT_EMAIL || 'ravularahulreddy2002@gmail.com';

    // 3. Forward email to FormSubmit
    const response = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        _replyto: email,
        _subject: `📬 Portfolio Contact: ${subject} (from ${name})`,
        Subject: subject,
        Message: message,
        _template: 'table',
        _captcha: 'false',
      }),
    });

    const result = await response.json().catch(() => ({}));

    const isActivation = typeof result.message === 'string' && result.message.includes('Activation');
    const isSucceeded = response.ok && (result.success === 'true' || result.success === true || isActivation);

    if (!isSucceeded) {
      return res.status(502).json({
        success: false,
        message: result.message || 'Unable to deliver your message right now. Please try again later.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Thank you! Your message has been sent successfully.',
      details: result,
    });
  } catch (error) {
    console.error('Error handling contact form in Vercel function:', error);
    return res.status(500).json({
      success: false,
      message: 'Unable to send your message right now. Please try again later.',
    });
  }
}
