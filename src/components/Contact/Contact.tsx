import React, { useState, useRef, useEffect } from "react";
import { Mail, Phone as PhoneIcon, Copy, Check, MapPin, Send, AlertCircle } from "lucide-react";
import { Github, Linkedin } from "../UI/BrandIcons";
import { SectionHeader } from "../UI/SectionHeader";
import { personalInfo } from "../../data/portfolioData";
import { submitContactForm, type FormState } from "../../services/contactService";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const MAX_MESSAGE_LENGTH = 1000;

export const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const getFieldError = (name: keyof FormState, value: string): string | undefined => {
    const trimmed = value.trim();

    if (name === "name") {
      if (!trimmed) return "Name is required.";
      if (trimmed.length < 3) return "Name must be at least 3 characters.";
    } else if (name === "email") {
      if (!trimmed) return "Email address is required.";
      if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmed)) {
        return "Please enter a valid email address.";
      }
    } else if (name === "subject") {
      if (!trimmed) return "Subject is required.";
      if (trimmed.length < 3) return "Subject must be at least 3 characters.";
    } else if (name === "message") {
      if (!trimmed) return "Message cannot be empty.";
      if (trimmed.length < 10) return "Message must be at least 10 characters.";
      if (trimmed.length > MAX_MESSAGE_LENGTH) {
        return `Message cannot exceed ${MAX_MESSAGE_LENGTH} characters.`;
      }
    }
    return undefined;
  };

  const validateField = (name: keyof FormState, value: string) => {
    const error = getFieldError(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const validate = (): boolean => {
    const tempErrors: FormErrors = {
      name: getFieldError("name", form.name),
      email: getFieldError("email", form.email),
      subject: getFieldError("subject", form.subject),
      message: getFieldError("message", form.message),
    };

    setErrors(tempErrors);
    return !Object.values(tempErrors).some(Boolean);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status === "success" || status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
    if (errors[name as keyof FormErrors]) {
      validateField(name as keyof FormState, value);
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    validateField(name as keyof FormState, value);
  };

  const copyToClipboard = async (text: string, type: "email" | "phone") => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
      }
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      if (type === "email") {
        setCopiedEmail(true);
        setCopiedPhone(false);
        copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2000);
      } else {
        setCopiedPhone(true);
        setCopiedEmail(false);
        copyTimerRef.current = window.setTimeout(() => setCopiedPhone(false), 2000);
      }
    } catch {
      // Clipboard blocked by browser policy; ignore silently
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      await submitContactForm(form);
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
      setErrors({});
    } catch (err: unknown) {
      setStatus("error");
      const message =
        err instanceof Error ? err.message : "Unable to send your message right now. Please try again.";
      setErrorMessage(message || "Unable to send your message right now. Please try again.");
    }
  };

  return (
    <section className="portfolio-section" id="contact">
      <div className="section-container">
        <SectionHeader
          number="10"
          eyebrowLabel="Get In Touch"
          title="Let's build something meaningful."
          subtitle="Available for React.js Frontend Engineer roles, product collaborations, and full-stack web projects."
        />

        <div className="contact-container-grid">
          {/* Left Column: Connect Info & Identity Block */}
          <div className="contact-info-column">
            <div className="availability-badge">
              <span className="pulse-dot" aria-hidden="true" />
              <span>AVAILABLE FOR OPPORTUNITIES</span>
            </div>

            <div className="editor-window">
              <div className="editor-titlebar">
                <div className="editor-controls" aria-hidden="true">
                  <span className="control close" />
                  <span className="control minimize" />
                  <span className="control expand" />
                </div>
                <span className="editor-filename">status.tsx</span>
              </div>
              <div className="editor-body">
                <div className="editor-line">
                  <span className="line-num">1</span>
                  <span>
                    <span className="code-keyword">const</span> <span className="code-var">developer</span> = &#123;
                  </span>
                </div>
                <div className="editor-line">
                  <span className="line-num">2</span>
                  <span>
                    {"  "}name: <span className="code-string">&quot;Rahul Reddy&quot;</span>,
                  </span>
                </div>
                <div className="editor-line">
                  <span className="line-num">3</span>
                  <span>
                    {"  "}role: <span className="code-string">&quot;React.js Developer&quot;</span>,
                  </span>
                </div>
                <div className="editor-line">
                  <span className="line-num">4</span>
                  <span>{"  "}skills: [</span>
                </div>
                <div className="editor-line">
                  <span className="line-num">5</span>
                  <span>
                    {"    "}<span className="code-string">&quot;TypeScript&quot;</span>,
                  </span>
                </div>
                <div className="editor-line">
                  <span className="line-num">6</span>
                  <span>
                    {"    "}<span className="code-string">&quot;Redux Toolkit&quot;</span>,
                  </span>
                </div>
                <div className="editor-line">
                  <span className="line-num">7</span>
                  <span>
                    {"    "}<span className="code-string">&quot;Mongoose/MongoDB&quot;</span>
                  </span>
                </div>
                <div className="editor-line">
                  <span className="line-num">8</span>
                  <span>{"  "}],</span>
                </div>
                <div className="editor-line">
                  <span className="line-num">9</span>
                  <span>
                    {"  "}relocate: <span className="code-bool">true</span>,
                  </span>
                </div>
                <div className="editor-line">
                  <span className="line-num">10</span>
                  <span>
                    {"  "}location: <span className="code-string">&quot;Hyderabad, IN&quot;</span>
                  </span>
                </div>
                <div className="editor-line">
                  <span className="line-num">11</span>
                  <span>&#125;;</span>
                </div>
              </div>
            </div>

            <div className="contact-methods">
              <div
                className="contact-method-card premium-card"
                onClick={() => copyToClipboard(personalInfo.email, "email")}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    copyToClipboard(personalInfo.email, "email");
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Copy email address ${personalInfo.email}`}
              >
                <div className="method-left">
                  <div className="icon-tile">
                    <Mail size={18} aria-hidden="true" />
                  </div>
                  <div className="method-details">
                    <span className="method-label">EMAIL ME</span>
                    <span className="method-value">{personalInfo.email}</span>
                  </div>
                </div>
                <span className="copy-action-btn" aria-hidden="true">
                  {copiedEmail ? <Check size={15} className="text-accent" /> : <Copy size={15} />}
                </span>
              </div>

              <div
                className="contact-method-card premium-card"
                onClick={() => copyToClipboard(personalInfo.phone, "phone")}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    copyToClipboard(personalInfo.phone, "phone");
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Copy phone number ${personalInfo.phone}`}
              >
                <div className="method-left">
                  <div className="icon-tile">
                    <PhoneIcon size={18} aria-hidden="true" />
                  </div>
                  <div className="method-details">
                    <span className="method-label">CALL ME</span>
                    <span className="method-value">{personalInfo.phone}</span>
                  </div>
                </div>
                <span className="copy-action-btn" aria-hidden="true">
                  {copiedPhone ? <Check size={15} className="text-accent" /> : <Copy size={15} />}
                </span>
              </div>

              <div className="contact-method-card premium-card static-card" style={{ cursor: "default" }}>
                <div className="method-left">
                  <div className="icon-tile">
                    <MapPin size={18} aria-hidden="true" />
                  </div>
                  <div className="method-details">
                    <span className="method-label">LOCATION</span>
                    <span className="method-value">{personalInfo.location}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-social-row">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary font-mono"
              >
                <Linkedin size={15} aria-hidden="true" /> LinkedIn
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary font-mono"
              >
                <Github size={15} aria-hidden="true" /> GitHub
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <form className="contact-form-card premium-card static-card" onSubmit={handleSubmit} noValidate>
            <div>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.25rem" }}>
                Send a Direct Message
              </h3>
              <p style={{ fontSize: "0.9rem" }}>
                Have a role, project, or question? Fill out the form and I will respond promptly.
              </p>
            </div>

            {/* Honeypot anti-spam field */}
            <div style={{ display: "none" }} aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                type="text"
                name="website"
                value={form.website}
                onChange={handleInputChange}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="contact-form-fields">
              <div className="form-row-2">
                <div className="form-field">
                  <label className="form-label" htmlFor="name">
                    YOUR NAME *
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    className={`form-input ${errors.name ? "error" : ""}`}
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <span className="field-error" id="name-error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="email">
                    EMAIL ADDRESS *
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    className={`form-input ${errors.email ? "error" : ""}`}
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <span className="field-error" id="email-error">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="subject">
                  SUBJECT *
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  className={`form-input ${errors.subject ? "error" : ""}`}
                  placeholder="Frontend role, project inquiry, etc."
                  value={form.subject}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                />
                {errors.subject && (
                  <span className="field-error" id="subject-error">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="message">
                  YOUR MESSAGE *
                </label>
                <textarea
                  id="message"
                  name="message"
                  className={`form-textarea ${errors.message ? "error" : ""}`}
                  placeholder="Share details about the opportunity or project..."
                  rows={4}
                  value={form.message}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  maxLength={MAX_MESSAGE_LENGTH}
                />
                <div className="form-meta-row">
                  {errors.message && (
                    <span className="field-error" id="message-error">
                      {errors.message}
                    </span>
                  )}
                  <span className="character-counter">
                    {form.message.length}/{MAX_MESSAGE_LENGTH}
                  </span>
                </div>
              </div>
            </div>

            {status === "error" && (
              <div className="submit-feedback submit-error" role="alert">
                <AlertCircle size={16} aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            )}

            {status === "success" && (
              <div className="submit-feedback submit-success" role="alert">
                <Check size={16} aria-hidden="true" />
                <span>Message sent successfully! I will get back to you soon.</span>
              </div>
            )}

            <button
              type="submit"
              className={`btn font-mono ${
                status === "loading"
                  ? "btn-loading"
                  : status === "success"
                  ? "btn-success"
                  : status === "error"
                  ? "btn-error"
                  : "btn-primary"
              }`}
              style={{ width: "100%" }}
              disabled={status === "loading"}
            >
              {status === "loading" ? (
                <>
                  <span className="spinner" aria-hidden="true" /> Sending...
                </>
              ) : status === "success" ? (
                <>
                  <Check size={16} aria-hidden="true" /> Message Sent
                </>
              ) : status === "error" ? (
                <>Try Again</>
              ) : (
                <>
                  <Send size={15} aria-hidden="true" /> Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
