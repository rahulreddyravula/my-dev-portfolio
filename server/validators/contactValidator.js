export const validateContactInput = (req, res, next) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {};

  // Allow honeypot requests to pass through to controller for silent bot trapping
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return next();
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name) {
    return res.status(400).json({ success: false, message: 'Name is required.' });
  }
  if (name.length < 3) {
    return res.status(400).json({ success: false, message: 'Name must be at least 3 characters.' });
  }

  if (!email) {
    return res.status(400).json({ success: false, message: 'Email address is required.' });
  }

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
  }

  if (!subject) {
    return res.status(400).json({ success: false, message: 'Subject is required.' });
  }
  if (subject.length < 3) {
    return res.status(400).json({ success: false, message: 'Subject must be at least 3 characters.' });
  }

  if (!message) {
    return res.status(400).json({ success: false, message: 'Message cannot be empty.' });
  }
  if (message.length < 10) {
    return res.status(400).json({ success: false, message: 'Message must be at least 10 characters.' });
  }
  if (message.length > 2000) {
    return res.status(400).json({ success: false, message: 'Message cannot exceed 2000 characters.' });
  }

  req.body.name = name;
  req.body.email = email;
  req.body.subject = subject;
  req.body.message = message;

  next();
};
