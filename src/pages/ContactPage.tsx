import { FormEvent, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, Check, Clock, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialFigure } from '../components/EditorialFigure';
import { COMPANY_INFO, ENGAGEMENT_MODELS, SERVICE_PRACTICES } from '../data/siteContent';

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  service: string;
  engagementModel: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'backend-required'; mailtoUrl: string; summaryText: string }
  | { status: 'submitted' }
  | { status: 'error'; detail: string };

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

function buildSummaryText(values: FormValues): string {
  const serviceObj = SERVICE_PRACTICES.find((s) => s.slug === values.service);
  const serviceLabel =
    values.service === 'careers'
      ? 'Careers / Consultant Profile'
      : serviceObj
        ? serviceObj.title
        : values.service || 'General Enquiry';
  return [
    `Full Name: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}`,
    values.phone.trim() ? `Phone: ${values.phone.trim()}` : null,
    values.organization.trim() ? `Organization / Role: ${values.organization.trim()}` : null,
    `Service Area: ${serviceLabel}`,
    values.engagementModel ? `Engagement Model: ${values.engagementModel}` : null,
    '',
    'Project / Training Details:',
    values.message.trim(),
  ]
    .filter((line): line is string => line !== null)
    .join('\n');
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (for example, name@company.com).';
  }

  if (values.phone.trim()) {
    const digits = values.phone.replace(/[^\d]/g, '');
    if (digits.length < 7 || digits.length > 15) {
      errors.phone = 'If provided, please enter a valid phone number (7 to 15 digits).';
    }
  }

  if (!values.message.trim()) {
    errors.message = 'Please describe your project, support, or training requirements.';
  } else if (values.message.trim().length < 15) {
    errors.message = 'Please provide a brief summary (at least 15 characters) so our team can route your enquiry.';
  }

  return errors;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialServiceParam = searchParams.get('service') || '';
  const initialModelParam = searchParams.get('model') || '';
  const matchedService =
    initialServiceParam === 'careers' || SERVICE_PRACTICES.some((p) => p.slug === initialServiceParam)
      ? initialServiceParam
      : '';
  const matchedModel = ENGAGEMENT_MODELS.some((m) => m.title === initialModelParam)
    ? initialModelParam
    : '';

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    service: matchedService,
    engagementModel: matchedModel,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });
  const [copied, setCopied] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (matchedService || matchedModel) {
      setValues((prev) => ({
        ...prev,
        ...(matchedService ? { service: matchedService } : {}),
        ...(matchedModel ? { engagementModel: matchedModel } : {}),
      }));
    }
  }, [matchedService, matchedModel]);

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submission.status !== 'idle') {
      setSubmission({ status: 'idle' });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      const target = formRef.current?.querySelector<HTMLElement>(`[name="${firstErrorField}"]`);
      target?.focus();
      return;
    }

    setErrors({});
    const summaryText = buildSummaryText(values);

    if (!CONTACT_ENDPOINT) {
      const subject = encodeURIComponent(
        `Project Enquiry — ${values.fullName.trim()}${values.organization.trim() ? ` (${values.organization.trim()})` : ''}`
      );
      const body = encodeURIComponent(summaryText);
      setSubmission({
        status: 'backend-required',
        mailtoUrl: `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`,
        summaryText,
      });
      return;
    }

    setSubmission({ status: 'submitting' });
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      setSubmission({ status: 'submitted' });
    } catch (err) {
      setSubmission({
        status: 'error',
        detail:
          err instanceof Error
            ? err.message
            : 'Unable to reach the configured submission endpoint.',
      });
    }
  };

  const handleCopySummary = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const errorCount = Object.keys(errors).length;

  return (
    <div className="fade-enter">
      <SeoHead
        title="Contact | Trivora Tech Consulting"
        description="Discuss your IT consulting, ERP implementation, 24/7 support, or corporate training requirements with Trivora Tech Consulting in Nellore, India."
        canonicalPath="/contact"
      />

      {/* Page Header */}
      <section className="section-compact band-paper rule-bottom">
        <div className="container">
          <p className="eyebrow">Contact &amp; Project Enquiry</p>
          <h1 className="display-title" style={{ marginTop: '1rem', maxWidth: '16ch' }}>
            {COMPANY_INFO.primaryCtaLabel}.
          </h1>
          <p className="lead-copy" style={{ marginTop: '1.25rem' }}>
            Reach out directly to scope an ERP or supply chain initiative, request experienced IT
            consultants, or discuss corporate and technical training programs.
          </p>
        </div>
      </section>

      {/* Two-Column Contact Layout */}
      <section className="section band-surface">
        <div className="container split-grid">
          {/* Left Column: Verified Business Info */}
          <aside style={{ display: 'grid', gap: '1.75rem', alignContent: 'start' }}>
            <div className="spec-ledger">
              <h2 className="spec-ledger-title">Business &amp; Contact Information</h2>
              <dl className="spec-ledger-list">
                <div className="spec-ledger-row">
                  <dt style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <MapPin size={14} aria-hidden="true" /> Address
                  </dt>
                  <dd>{COMPANY_INFO.addressLine}</dd>
                </div>
                <div className="spec-ledger-row">
                  <dt style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Mail size={14} aria-hidden="true" /> Email
                  </dt>
                  <dd>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="inline-link">
                      {COMPANY_INFO.email}
                    </a>
                  </dd>
                </div>
                <div className="spec-ledger-row">
                  <dt style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Phone size={14} aria-hidden="true" /> Telephone
                  </dt>
                  <dd>
                    <a href={COMPANY_INFO.phoneHref} className="inline-link">
                      {COMPANY_INFO.phone}
                    </a>
                  </dd>
                </div>
                <div className="spec-ledger-row">
                  <dt style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Clock size={14} aria-hidden="true" /> Opening Hours
                  </dt>
                  <dd>{COMPANY_INFO.hours}</dd>
                </div>
              </dl>
            </div>

            <div
              style={{
                border: '1px solid var(--border-hairline)',
                backgroundColor: 'var(--bg-paper)',
                padding: '1.5rem',
                display: 'grid',
                gap: '0.75rem',
              }}
            >
              <h2 className="heading-md" style={{ fontSize: 'var(--text-lg)' }}>
                How to structure your enquiry
              </h2>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-secondary)' }}>
                To help our delivery team review your needs promptly, include your target practice
                area (Supply Chain, IT Consulting, IT Development &amp; 24/7 Support, or Training),
                preferred engagement model (Fixed-Fee, Direct Consultant, Train &amp; Hire, or
                Contract to Hire), and timeline.
              </p>
            </div>

            <EditorialFigure
              src="/assets/images/studio-architecture.jpg"
              alt="Modern consulting office interior representing Trivora Tech Consulting's Nellore, India workspace"
              caption={`Consultancy Office · ${COMPANY_INFO.cityRegion}`}
            />
          </aside>

          {/* Right Column: Accessible Validated Form */}
          <div className="form-panel">
            <h2 className="heading-lg" style={{ marginBottom: '0.5rem' }}>
              Get in touch with us
            </h2>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-secondary)', marginBottom: '1.75rem' }}>
              Fields marked with <span aria-hidden="true" style={{ color: 'var(--status-error)' }}>*</span>
              <span className="sr-only">an asterisk</span> are required.
            </p>

            {errorCount > 0 && (
              <div className="alert-box alert-error" role="alert" style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '0.625rem', alignItems: 'flex-start' }}>
                  <AlertCircle size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                      Please review {errorCount} {errorCount === 1 ? 'field' : 'fields'} below before continuing.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {submission.status === 'backend-required' && (
              <div
                className="alert-box alert-notice"
                role="status"
                aria-live="polite"
                style={{ marginBottom: '1.5rem', display: 'grid', gap: '0.875rem' }}
              >
                <div style={{ display: 'flex', gap: '0.625rem', alignItems: 'flex-start' }}>
                  <AlertCircle
                    size={18}
                    aria-hidden="true"
                    style={{ color: 'var(--status-notice)', flexShrink: 0, marginTop: '3px' }}
                  />
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                      Enquiry validated — backend mail endpoint not yet connected
                    </p>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-secondary)', marginTop: '0.35rem' }}>
                      Your details passed validation, but this static frontend does not have a
                      server endpoint (<code style={{ fontFamily: 'var(--font-mono)' }}>VITE_CONTACT_ENDPOINT</code>)
                      configured to transmit messages automatically. Send your enquiry directly
                      via email or copy the formatted summary below:
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <a href={submission.mailtoUrl} className="btn btn-primary">
                    <Mail size={16} aria-hidden="true" />
                    Open email to {COMPANY_INFO.email}
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => handleCopySummary(submission.summaryText)}
                  >
                    {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                    {copied ? 'Copied summary' : 'Copy enquiry summary'}
                  </button>
                </div>
              </div>
            )}

            {submission.status === 'submitted' && (
              <div
                className="alert-box"
                role="status"
                aria-live="polite"
                style={{
                  marginBottom: '1.5rem',
                  backgroundColor: 'var(--status-success-bg)',
                  borderColor: '#bbf7d0',
                  color: 'var(--status-success)',
                }}
              >
                <p style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                  Enquiry received
                </p>
                <p style={{ fontSize: 'var(--text-sm)', marginTop: '0.25rem' }}>
                  Thank you. Your message has been submitted to Trivora Tech Consulting.
                </p>
              </div>
            )}

            {submission.status === 'error' && (
              <div className="alert-box alert-error" role="alert" style={{ marginBottom: '1.5rem' }}>
                <p style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                  Unable to submit enquiry
                </p>
                <p style={{ fontSize: 'var(--text-sm)', marginTop: '0.25rem' }}>
                  {submission.detail} You can still reach us directly at{' '}
                  <a href={`mailto:${COMPANY_INFO.email}`} style={{ textDecoration: 'underline' }}>
                    {COMPANY_INFO.email}
                  </a>
                  .
                </p>
              </div>
            )}

            <form ref={formRef} onSubmit={handleSubmit} noValidate className="form-grid">
              <div className="form-row-2">
                <div className="field-group">
                  <label htmlFor="contact-fullName" className="field-label">
                    Full name <span className="field-required" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Enter your full name"
                    value={values.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                    className="field-input"
                  />
                  {errors.fullName && (
                    <span id="error-fullName" className="field-error">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="field-group">
                  <label htmlFor="contact-email" className="field-label">
                    Email address <span className="field-required" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="name@company.com"
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className="field-input"
                  />
                  {errors.email && (
                    <span id="error-email" className="field-error">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-row-2">
                <div className="field-group">
                  <label htmlFor="contact-phone" className="field-label">
                    Phone <span className="field-hint">(optional)</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 ..."
                    value={values.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className="field-input"
                  />
                  {errors.phone && (
                    <span id="error-phone" className="field-error">
                      {errors.phone}
                    </span>
                  )}
                </div>

                <div className="field-group">
                  <label htmlFor="contact-organization" className="field-label">
                    Organization / Role <span className="field-hint">(optional)</span>
                  </label>
                  <input
                    id="contact-organization"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    placeholder="Company name or current role"
                    value={values.organization}
                    onChange={(e) => handleFieldChange('organization', e.target.value)}
                    className="field-input"
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="field-group">
                  <label htmlFor="contact-service" className="field-label">
                    Practice area <span className="field-hint">(optional)</span>
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={values.service}
                    onChange={(e) => handleFieldChange('service', e.target.value)}
                    className="field-select"
                  >
                    <option value="">Select a practice area</option>
                    {SERVICE_PRACTICES.map((practice) => (
                      <option key={practice.slug} value={practice.slug}>
                        {practice.index} · {practice.title}
                      </option>
                    ))}
                    <option value="careers">Careers / Consultant Profile</option>
                  </select>
                </div>

                <div className="field-group">
                  <label htmlFor="contact-model" className="field-label">
                    Engagement model <span className="field-hint">(optional)</span>
                  </label>
                  <select
                    id="contact-model"
                    name="engagementModel"
                    value={values.engagementModel}
                    onChange={(e) => handleFieldChange('engagementModel', e.target.value)}
                    className="field-select"
                  >
                    <option value="">Select an engagement model</option>
                    {ENGAGEMENT_MODELS.map((model) => (
                      <option key={model.index} value={model.title}>
                        {model.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="contact-message" className="field-label">
                  Message <span className="field-required" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  placeholder="How can we help you? Share your project scope, ERP/supply chain goals, support needs, or training interest."
                  value={values.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : 'hint-message'}
                  className="field-textarea"
                />
                <span id="hint-message" className="field-hint">
                  Minimum 15 characters. Please avoid sharing sensitive credentials or confidential data.
                </span>
                {errors.message && (
                  <span id="error-message" className="field-error">
                    {errors.message}
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', paddingTop: '0.5rem' }}>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submission.status === 'submitting'}
                >
                  <Send size={16} aria-hidden="true" />
                  {submission.status === 'submitting' ? 'Sending...' : 'Send enquiry'}
                </button>
                <span className="field-hint">
                  Direct phone: <a href={COMPANY_INFO.phoneHref} className="inline-link">{COMPANY_INFO.phone}</a>
                </span>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
