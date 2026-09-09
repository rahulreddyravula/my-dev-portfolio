import nodemailer from 'nodemailer';

/**
 * Creates and configures the Nodemailer transporter if credentials are provided.
 */
const createTransporter = () => {
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;

  if (!emailUser || !emailPass) {
    return null;
  }

  // Custom SMTP configuration if provided
  if (process.env.SMTP_HOST) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587', 10),
      secure: process.env.SMTP_SECURE === 'true' || process.env.SMTP_PORT === '465',
      auth: {
        user: emailUser,
        pass: emailPass
      }
    });
  }

  // Default to standard Gmail service
  return nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || 'gmail',
    auth: {
      user: emailUser,
      pass: emailPass
    }
  });
};

/**
 * Sends a contact notification email to the portfolio owner (ravularahulreddy2002@gmail.com).
 * Uses Nodemailer if EMAIL_PASS is present, or direct FormSubmit HTTP delivery (Zero-password needed).
 *
 * @param {Object} params
 * @param {string} params.name - Sender's name
 * @param {string} params.email - Sender's email address
 * @param {string} params.subject - Message subject
 * @param {string} params.message - Message body
 */
export const sendContactEmail = async ({ name, email, subject, message }) => {
  const recipientEmail = process.env.RECIPIENT_EMAIL || 'ravularahulreddy2002@gmail.com';
  const transporter = createTransporter();

  // If Nodemailer is configured with App Password, use SMTP
  if (transporter) {
    const timestamp = new Date().toLocaleString('en-US', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'full',
      timeStyle: 'medium'
    });

    const mailOptions = {
      from: `"Portfolio Contact Form" <${process.env.EMAIL_USER}>`,
      to: recipientEmail,
      replyTo: email,
      subject: `📬 Portfolio Contact: ${subject} (from ${name})`,
      text: `You have received a new contact message from your portfolio website!\n\n` +
            `Sender Name: ${name}\n` +
            `Sender Email: ${email}\n` +
            `Subject: ${subject}\n` +
            `Received At: ${timestamp} IST\n\n` +
            `Message:\n${message}\n\n` +
            `---\nYou can reply directly to this email to respond to ${name} (${email}).`,
      html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <title>New Portfolio Message</title>
        </head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #0d1117; color: #e6edf3; padding: 24px;">
          <div style="max-width: 600px; margin: auto; background-color: #161b22; border: 1px solid #30363d; border-radius: 12px; overflow: hidden;">
            <div style="background: linear-gradient(135deg, #6366f1 0%, #06b6d4 100%); padding: 20px; text-align: center;">
              <h2 style="color: #ffffff; margin: 0;">New Message from Portfolio</h2>
            </div>
            <div style="padding: 24px;">
              <p><strong>From:</strong> ${escapeHtml(name)} (<a href="mailto:${escapeHtml(email)}" style="color: #58a6ff;">${escapeHtml(email)}</a>)</p>
              <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
              <p><strong>Time:</strong> ${timestamp} IST</p>
              <div style="background-color: #0d1117; border-left: 4px solid #6366f1; border-radius: 6px; padding: 16px; margin: 16px 0; color: #f0f6fc; white-space: pre-wrap;">${escapeHtml(message)}</div>
              <div style="text-align: center; margin-top: 24px;">
                <a href="mailto:${escapeHtml(email)}?subject=${encodeURIComponent('Re: ' + subject)}" style="background: #6366f1; color: #ffffff; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-weight: bold; display: inline-block;">Reply to ${escapeHtml(name)}</a>
              </div>
            </div>
          </div>
        </body>
        </html>
      `
    };

    try {
      const info = await transporter.sendMail(mailOptions);
      console.log(`✉️ [Nodemailer] Email sent successfully to ${recipientEmail} (ID: ${info.messageId})`);
      return { sent: true, messageId: info.messageId };
    } catch (error) {
      console.error('❌ [Nodemailer] Failed to send email:', error.message);
      // Fallback to FormSubmit API if SMTP fails
    }
  }

  // Option 2: Automatic Zero-Password API Delivery to ravularahulreddy2002@gmail.com
  try {
    const origin = process.env.CLIENT_URL || 'http://localhost:5173';
    const response = await fetch(`https://formsubmit.co/ajax/${recipientEmail}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Origin': origin,
        'Referer': `${origin}/`
      },
      body: JSON.stringify({
        name,
        email,
        _replyto: email,
        _subject: `📬 Portfolio Contact: ${subject} (from ${name})`,
        Subject: subject,
        Message: message,
        _template: 'table',
        _captcha: 'false'
      })
    });

    const result = await response.json();

    if (result.success === 'true' || result.success === true) {
      console.log(`✉️ [Email Delivery] Contact message delivered to ${recipientEmail} successfully!`);
      return { sent: true, provider: 'formsubmit' };
    } else if (result.message && result.message.includes('Activation')) {
      console.log('---------------------------------------------------------------------------------');
      console.log(`📩 [ACTION REQUIRED ONCE]: FormSubmit sent an activation email to ${recipientEmail}.`);
      console.log(`👉 Open your inbox at ${recipientEmail} and click "Activate Form" once to start receiving all messages!`);
      console.log('---------------------------------------------------------------------------------');
      return { sent: false, activationRequired: true };
    } else {
      console.log(`✉️ [Email Delivery Status]: ${result.message || JSON.stringify(result)}`);
      return { sent: true, result };
    }
  } catch (apiError) {
    console.error('❌ [Email Delivery] Error delivering email:', apiError.message);
    return { sent: false, error: apiError.message };
  }
};

/**
 * Sends a polite automated confirmation receipt to the visitor if SMTP is enabled.
 */
export const sendConfirmationEmail = async ({ name, email, subject }) => {
  const transporter = createTransporter();
  if (!transporter) return;

  const mailOptions = {
    from: `"Rahul Reddy Ravula" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: `Thanks for reaching out! - "${subject}"`,
    text: `Hi ${name},\n\nThank you for reaching out through my portfolio website! I have received your message regarding "${subject}" and will get back to you as soon as possible.\n\nBest regards,\nRahul Reddy Ravula`,
    html: `
      <!DOCTYPE html>
      <html>
      <body style="font-family: sans-serif; background: #0d1117; color: #e6edf3; padding: 24px;">
        <div style="max-width: 540px; margin: auto; background: #161b22; border: 1px solid #30363d; border-radius: 12px; padding: 24px;">
          <h2 style="color: #58a6ff; margin-top: 0;">Thanks for reaching out, ${escapeHtml(name)}! 👋</h2>
          <p style="color: #c9d1d9; font-size: 15px; line-height: 1.6;">
            I have received your message regarding <strong>"${escapeHtml(subject)}"</strong>.
          </p>
          <p style="color: #c9d1d9; font-size: 15px; line-height: 1.6;">
            I will review your inquiry and get back to you as soon as possible.
          </p>
          <hr style="border: none; border-top: 1px solid #30363d; margin: 24px 0;" />
          <p style="color: #8b949e; font-size: 13px; margin-bottom: 0;">
            Best regards,<br />
            <strong style="color: #f0f6fc;">Rahul Reddy Ravula</strong>
          </p>
        </div>
      </body>
      </html>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch {
    // Silent catch for auto-reply
  }
};

function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
