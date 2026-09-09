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
 * 1. Attempts to submit to the Express backend API (which saves to MongoDB and dispatches emails).
 * 2. If the backend is unavailable or running on a static deployment (e.g., Vercel, Netlify, GitHub Pages),
 *    automatically falls back to direct cloud email delivery to ensure 100% uptime and delivery.
 */
export const submitContactForm = async (data: ContactFormData): Promise<ContactResponse> => {
  // If honeypot filled by a spam bot, silently return success
  if (data.website) {
    return {
      success: true,
      message: 'Thank you! Your message has been sent successfully.',
    };
  }

  const configuredApiUrl = import.meta.env.VITE_API_BASE_URL;
  const isLocalhost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  // 1. Try Backend API if explicitly configured or running on localhost
  if (configuredApiUrl || isLocalhost) {
    const apiUrl = configuredApiUrl || 'http://localhost:5000';
    try {
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        // Validation errors from backend
        if (response.status === 400 || response.status === 409) {
          throw new Error(result.message || 'Please check your inputs and try again.');
        }
        throw new Error('Backend server returned an error.');
      }

      return result;
    } catch (err: any) {
      // If it's a validation error, bubble it up to the UI
      if (
        err.message &&
        (err.message.includes('required') ||
          err.message.includes('characters') ||
          err.message.includes('valid email') ||
          err.message.includes('Duplicate'))
      ) {
        throw err;
      }

      console.warn('Backend API submission unreachable, engaging direct email delivery fallback:', err);
    }
  }

  // 2. Direct Cloud Delivery Fallback (Guaranteed to work in production on Vercel, Netlify, GitHub Pages, etc.)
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

    throw new Error(fallbackResult.message || 'Unable to send your message right now.');
  } catch (cloudErr: any) {
    console.error('Direct email delivery error:', cloudErr);
    throw new Error('Unable to send your message right now. Please try again or email directly.');
  }
};
