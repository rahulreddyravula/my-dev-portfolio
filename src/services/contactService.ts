export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // Honeypot field (hidden from users, targeted at spam bots)
}

export type FormState = ContactFormData;

export interface ContactResponse {
  success: boolean;
  message: string;
}

const RECIPIENT_EMAIL = 'ravularahulreddy2002@gmail.com';

/**
 * Submits the contact form data.
 * 1. Attempts to submit to the /api/contact endpoint (Local Express backend or Vercel Serverless Function).
 * 2. If the API endpoint is unavailable, automatically falls back to direct cloud delivery.
 */
export const submitContactForm = async (data: ContactFormData): Promise<ContactResponse> => {
  // If honeypot filled by a spam bot, silently return success
  if (data.website) {
    return {
      success: true,
      message: 'Thank you! Your message has been sent successfully.',
    };
  }

  const isLocalhost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
  const configuredApiUrl = import.meta.env.VITE_API_BASE_URL;
  const apiUrl = configuredApiUrl || (isLocalhost ? 'http://localhost:5000' : '');

  // 1. Try API Endpoint (/api/contact) - works in local Express & Vercel Serverless
  try {
    const response = await fetch(`${apiUrl}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      const result = await response.json();
      return result;
    } else if (response.status === 400 || response.status === 409) {
      const result = await response.json();
      throw new Error(result.message || 'Please check your inputs and try again.');
    }
  } catch (err: any) {
    if (
      err.message &&
      (err.message.includes('required') ||
        err.message.includes('characters') ||
        err.message.includes('valid email') ||
        err.message.includes('Duplicate'))
    ) {
      throw err;
    }
    console.warn('API endpoint unavailable, falling back to direct cloud delivery:', err);
  }

  // 2. Direct Cloud Delivery Fallback
  try {
    const fallbackResponse = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        _replyto: data.email,
        _subject: `📬 Portfolio Contact: ${data.subject} (from ${data.name})`,
        Subject: data.subject,
        Message: data.message,
        _template: 'table',
        _captcha: 'false',
      }),
    });

    const fallbackResult = await fallbackResponse.json();

    if (
      fallbackResult.success === 'true' ||
      fallbackResult.success === true ||
      (fallbackResult.message && fallbackResult.message.includes('Activation'))
    ) {
      return {
        success: true,
        message: 'Thank you! Your message has been sent successfully.',
      };
    }

    throw new Error(fallbackResult.message || 'Unable to send message.');
  } catch (cloudErr: any) {
    console.error('Direct email delivery error:', cloudErr);
    throw new Error('Unable to send your message right now. Please try again or email directly.');
  }
};
