'use client';

import { useState, type FormEvent } from 'react';
import SlideIn from '@/components/ui/SlideIn';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

const serviceOptions = [
  { label: 'Web Development', value: 'WEB' },
  { label: 'Creative Production', value: 'EDIT' },
  { label: 'Hardware & IoT', value: 'IOT' },
  { label: 'Digital Strategy', value: 'SOCIAL' },
  { label: 'Multiple Services', value: 'MULTIPLE' },
];

function Spinner() {
  return (
    <svg
      className="animate-spin h-5 w-5 text-white"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    serviceType: '',
    message: '',
  });
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const isDisabled = status === 'loading';

  function validate(): string | null {
    if (!formData.name.trim()) return 'Please enter your name.';
    if (!formData.email.trim()) return 'Please enter your email.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      return 'Please enter a valid email address.';
    if (!formData.serviceType) return 'Please select a service.';
    if (!formData.message.trim()) return 'Please enter a message.';
    return null;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const validationError = validate();
    if (validationError) {
      setStatus('error');
      setErrorMessage(validationError);
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          serviceType: formData.serviceType,
          message: formData.message.trim(),
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Something went wrong (${res.status})`);
      }

      setStatus('success');
      setFormData({ name: '', email: '', serviceType: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error ? err.message : 'Failed to send message. Please try again.'
      );
    }
  }

  const inputBaseClass =
    'w-full bg-transparent border-0 border-b-[1.5px] border-[var(--border)] px-0 py-3 text-[var(--foreground)] font-[family-name:var(--font-jakarta)] text-[0.9375rem] outline-none transition-colors duration-200 focus:border-[var(--accent)] disabled:opacity-50 disabled:cursor-not-allowed';

  return (
    <section
      id="contact"
      className="py-24 sm:py-32"
      style={{ backgroundColor: 'var(--background-alt)' }}
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left — info */}
          <SlideIn direction="left">
            <div>
              <div className="w-10 h-[3px] bg-[var(--accent)] mb-4" />
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight mb-4">
                Let&apos;s work together
              </h2>
              <p className="text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] text-base leading-relaxed mb-10 max-w-[440px]">
                Have a project in mind? Tell us about it and we&apos;ll get back to you
                within 24 hours.
              </p>

              <div className="space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] font-semibold mb-1">
                    Email
                  </p>
                  <a
                    href="mailto:etrixinfo@gmail.com"
                    className="text-[var(--foreground)] font-[family-name:var(--font-jakarta)] font-medium hover:text-[var(--accent)] transition-colors"
                  >
                    etrixinfo@gmail.com
                  </a>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] font-semibold mb-1">
                    Phone
                  </p>
                  <a
                    href="tel:7010168180"
                    className="text-[var(--foreground)] font-[family-name:var(--font-jakarta)] font-medium hover:text-[var(--accent)] transition-colors"
                  >
                    +91 7010168180
                  </a>
                </div>
              </div>
            </div>
          </SlideIn>

          {/* Right — form */}
          <div>
            <form onSubmit={handleSubmit} noValidate>
              <div className="space-y-6">
                <SlideIn direction="up" delay={0}>
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs uppercase tracking-widest text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] font-semibold mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      required
                      disabled={isDisabled}
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((d) => ({ ...d, name: e.target.value }))
                      }
                      className={inputBaseClass}
                      placeholder="Your full name"
                      suppressHydrationWarning={true}
                    />
                  </div>
                </SlideIn>

                <SlideIn direction="up" delay={100}>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs uppercase tracking-widest text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] font-semibold mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      required
                      disabled={isDisabled}
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((d) => ({ ...d, email: e.target.value }))
                      }
                      className={inputBaseClass}
                      placeholder="you@company.com"
                      suppressHydrationWarning={true}
                    />
                  </div>
                </SlideIn>

                <SlideIn direction="up" delay={200}>
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs uppercase tracking-widest text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] font-semibold mb-2"
                    >
                      Service
                    </label>
                    <select
                      id="contact-service"
                      required
                      disabled={isDisabled}
                      value={formData.serviceType}
                      onChange={(e) =>
                        setFormData((d) => ({ ...d, serviceType: e.target.value }))
                      }
                      className={`${inputBaseClass} cursor-pointer appearance-none`}
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3e%3cpath d='M3 5l3 3 3-3' fill='none' stroke='%2364748B' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3e%3c/svg%3e")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 0 center',
                      }}
                      suppressHydrationWarning={true}
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {serviceOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </SlideIn>

                <SlideIn direction="up" delay={300}>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs uppercase tracking-widest text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] font-semibold mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      disabled={isDisabled}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData((d) => ({ ...d, message: e.target.value }))
                      }
                      className={`${inputBaseClass} resize-none`}
                      placeholder="Tell us about your project"
                      suppressHydrationWarning={true}
                    />
                  </div>
                </SlideIn>

                {/* Status messages */}
                {status === 'success' && (
                  <p className="text-sm font-[family-name:var(--font-jakarta)] font-medium text-emerald-600">
                    Message sent — we&apos;ll be in touch within 24 hours.
                  </p>
                )}
                {status === 'error' && errorMessage && (
                  <p className="text-sm font-[family-name:var(--font-jakarta)] font-medium text-red-600">
                    {errorMessage}
                  </p>
                )}

                <SlideIn direction="up" delay={400}>
                  <button
                    type="submit"
                    disabled={isDisabled}
                    className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                    suppressHydrationWarning={true}
                  >
                    {isDisabled ? (
                      <>
                        <Spinner />
                        Sending…
                      </>
                    ) : (
                      'Send message'
                    )}
                  </button>
                </SlideIn>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
