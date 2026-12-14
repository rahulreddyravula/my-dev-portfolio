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

class ContactApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ContactApiError';
    this.status = status;
  }
}

const RECIPIENT_EMAIL = 'ravularahulreddy2002@gmail.com';

/**
 * Submits the contact form data.
 * 1. Attempts to submit to /api/contact (Local Express backend or Vercel Serverless Function).
 * 2. Preserves client/rate-limit errors (400, 409, 429) without bypassing backend protections.
 * 3. Falls back to direct cloud delivery only when the API endpoint itself is unreachable.
 */
export const submitContactForm = async (data: ContactFormData): Promise<ContactResponse> => {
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

  try {
    const response = await fetch(`${apiUrl}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      return (await response.json()) as ContactResponse;
    }

    if (response.status === 400 || response.status === 409 || response.status === 429) {
      const result = await response.json().catch(() => ({}));
      throw new ContactApiError(
        result.message || 'Please check your inputs and try again.',
        response.status
      );
    }
  } catch (err: unknown) {
    if (err instanceof ContactApiError) {
      throw err;
    }
    console.warn('API endpoint unavailable, falling back to direct cloud delivery:', err);
  }

  try {
    const fallbackResponse = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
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

    const fallbackResult = await fallbackResponse.json().catch(() => ({}));

    if (
      fallbackResponse.ok &&
      (fallbackResult.success === 'true' ||
        fallbackResult.success === true ||
        (typeof fallbackResult.message === 'string' && fallbackResult.message.includes('Activation')))
    ) {
      return {
        success: true,
        message: 'Thank you! Your message has been sent successfully.',
      };
    }

    throw new Error(fallbackResult.message || 'Unable to send message.');
  } catch (cloudErr: unknown) {
    console.error('Direct email delivery error:', cloudErr);
    throw new Error('Unable to send your message right now. Please try again or email directly.');
  }
};
