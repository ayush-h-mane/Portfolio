import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { GithubIcon, InstagramIcon, LinkedinIcon, WhatsAppIcon } from './Icons';
import { ENQUIRY_REASONS, ENQUIRY_TOPICS, PERSONAL_INFO } from '../data/portfolioData';
import { gsap, prefersReducedMotion } from '../utils/smoothScroll';
import { ScrollReveal } from './ScrollReveal';
import { DecryptedText, Magnet, SplitText } from './reactbits';

const STEP_LABELS = [
  'Purpose',
  'Organization',
  'Discussion',
  'Your Details',
  'Review',
];

export const Contact: React.FC = () => {
  const [step, setStep] = useState(1);
  const [reason, setReason] = useState<string>(ENQUIRY_REASONS[0].label);
  const [company, setCompany] = useState('');
  const [website, setWebsite] = useState('');
  const [role, setRole] = useState('');
  const [topics, setTopics] = useState<string[]>(['Project details']);
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [stepError, setStepError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'sent' | 'error'>('idle');
  const [errorDetail, setErrorDetail] = useState('');

  const stepBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !stepBodyRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        stepBodyRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.56, ease: 'expo.out', clearProps: 'transform' }
      );
    }, stepBodyRef);
    return () => ctx.revert();
  }, [step]);

  const toggleTopic = (topic: string) => {
    setTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const validateCurrentStep = (): boolean => {
    setStepError('');
    if (step === 1 && !reason.trim()) {
      setStepError('Please select what brings you here.');
      return false;
    }
    if (step === 3 && !message.trim()) {
      setStepError('Please share a brief overview of what you would like to discuss.');
      return false;
    }
    if (step === 4) {
      if (!name.trim()) {
        setStepError('Please enter your name.');
        return false;
      }
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
      if (!emailOk) {
        setStepError('Please enter a valid professional email address.');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    setStep((prev) => Math.min(5, prev + 1));
  };

  const handlePrev = () => {
    setStepError('');
    setStep((prev) => Math.max(1, prev - 1));
  };

  const buildMailtoHref = (): string => {
    const subject = encodeURIComponent(`[Portfolio Enquiry] ${reason} — ${name || 'New Contact'}`);
    const body = encodeURIComponent(
      [
        `Purpose: ${reason}`,
        company ? `Organization: ${company}` : '',
        role ? `Role: ${role}` : '',
        website ? `Website: ${website}` : '',
        topics.length ? `Topics: ${topics.join(', ')}` : '',
        `From: ${name} (${email}${phone ? ` · ${phone}` : ''})`,
        '',
        message,
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateCurrentStep()) return;

    setIsSubmitting(true);
    setSubmitState('idle');
    setErrorDetail('');

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PERSONAL_INFO.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || 'Not provided',
          purpose: reason,
          organization: company.trim() || 'Not specified',
          website: website.trim() || 'Not specified',
          role: role.trim() || 'Not specified',
          topics: topics.join(', ') || 'General',
          message: message.trim(),
          _subject: `Portfolio Enquiry (${reason}) from ${name.trim()}`,
          _template: 'table',
        }),
      });

      if (res.ok) {
        setSubmitState('sent');
      } else {
        setSubmitState('error');
        setErrorDetail(
          'The form endpoint could not accept the submission right now. You can send the exact same enquiry directly via your email client below.'
        );
      }
    } catch {
      setSubmitState('error');
      setErrorDetail(
        'Network error while submitting. Use the pre-filled email link below to send your enquiry directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setReason(ENQUIRY_REASONS[0].label);
    setCompany('');
    setWebsite('');
    setRole('');
    setTopics(['Project details']);
    setMessage('');
    setName('');
    setEmail('');
    setPhone('');
    setStepError('');
    setSubmitState('idle');
    setErrorDetail('');
  };

  return (
    <div className="editorial-band--alt">
      <section id="contact" className="editorial-container" aria-label="Interactive Contact Enquiry">
        <div className="section-header-block">
          <div className="section-kicker">
            <DecryptedText text="05 · Guided Enquiry" animateOn="view" />
          </div>
          <SplitText
            as="h2"
            text="WHAT WOULD YOU LIKE TO BUILD TOGETHER?"
            className="section-heading"
            splitType="words"
            stagger={0.068}
            duration={1.15}
          />
          <ScrollReveal delay={130} duration={1.12} distance={24}>
            <p className="section-subtitle">
              Share a software engineering opportunity, AI/ML role, freelance build, or technical
              collaboration through five quick steps—or reach out directly.
            </p>
          </ScrollReveal>
        </div>

        <div className="enquiry-layout">
          {/* Left Column: Real Direct Channels & Resume */}
          <ScrollReveal delay={100} duration={1.2} distance={32}>
            <div
              className="editorial-surface"
              style={{
                padding: '1.85rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.35rem',
              }}
            >
            <div>
              <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--accent-text)' }}>
                DIRECT CHANNELS
              </div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-heading)', marginTop: '0.25rem' }}>
                Reach Ayush Directly
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  padding: '0.82rem 0.95rem',
                  borderRadius: '6px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  textDecoration: 'none',
                  color: 'var(--text-heading)',
                }}
              >
                <Mail size={16} color="var(--accent-text)" style={{ flexShrink: 0 }} />
                <span style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                  <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.64rem', color: 'var(--text-faint)' }}>EMAIL</span>
                  <span style={{ fontSize: '0.89rem', fontWeight: 600, wordBreak: 'break-all' }}>{PERSONAL_INFO.email}</span>
                </span>
              </a>

              <a
                href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  padding: '0.82rem 0.95rem',
                  borderRadius: '6px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  textDecoration: 'none',
                  color: 'var(--text-heading)',
                }}
              >
                <Phone size={16} color="var(--accent-text)" style={{ flexShrink: 0 }} />
                <span style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.64rem', color: 'var(--text-faint)' }}>PHONE</span>
                  <span style={{ fontSize: '0.89rem', fontWeight: 600 }}>{PERSONAL_INFO.phone}</span>
                </span>
              </a>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  padding: '0.82rem 0.95rem',
                  borderRadius: '6px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-heading)',
                }}
              >
                <MapPin size={16} color="var(--accent-text)" style={{ flexShrink: 0 }} />
                <span style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.64rem', color: 'var(--text-faint)' }}>LOCATION</span>
                  <span style={{ fontSize: '0.89rem', fontWeight: 600 }}>{PERSONAL_INFO.location}</span>
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingTop: '0.85rem', borderTop: '1px solid var(--border-subtle)' }}>
              <a
                href={PERSONAL_INFO.cvUrl}
                download="Ayush_H_Mane_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ width: '100%' }}
              >
                <Download size={14} />
                <span>Download Resume PDF</span>
              </a>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem' }}>
                {[
                  { icon: GithubIcon, href: PERSONAL_INFO.github, label: 'GitHub' },
                  { icon: LinkedinIcon, href: PERSONAL_INFO.linkedin, label: 'LinkedIn' },
                  { icon: WhatsAppIcon, href: PERSONAL_INFO.whatsapp, label: 'WhatsApp' },
                  { icon: InstagramIcon, href: PERSONAL_INFO.instagram, label: 'Instagram' },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    style={{ padding: '0.5rem 0.7rem', fontSize: '0.79rem' }}
                  >
                    <item.icon size={14} />
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          </ScrollReveal>

          {/* Right Column: 5-Step Guided Interactive Enquiry Form */}
          <ScrollReveal delay={200} duration={1.22} distance={36}>
            <form
              onSubmit={handleSubmit}
              className="editorial-surface"
              style={{
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
              }}
            >
            {/* Progress Header */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--accent-text)' }}>
                  STEP 0{step} / 05 — {STEP_LABELS[step - 1].toUpperCase()}
                </span>
                <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.7rem', color: 'var(--text-faint)' }}>
                  {Math.round((step / 5) * 100)}%
                </span>
              </div>

              {/* Segmented Progress Bar */}
              <div
                aria-label={`Enquiry step ${step} of 5`}
                style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.35rem' }}
              >
                {STEP_LABELS.map((label, idx) => {
                  const sNum = idx + 1;
                  const done = sNum <= step;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => {
                        if (sNum < step) {
                          setStepError('');
                          setStep(sNum);
                        }
                      }}
                      disabled={sNum > step}
                      title={`Step 0${sNum}: ${label}`}
                      aria-label={`Go to step ${sNum}: ${label}`}
                      style={{
                        height: '5px',
                        borderRadius: '2px',
                        border: 'none',
                        padding: 0,
                        background: done ? 'var(--accent)' : 'var(--border-subtle)',
                        cursor: sNum < step ? 'pointer' : 'default',
                        transition: 'background-color 0.25s ease',
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Active Step Body */}
            <div ref={stepBodyRef} style={{ minHeight: '250px', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              {submitState === 'sent' ? (
                <div
                  style={{
                    padding: '1.5rem',
                    borderRadius: '8px',
                    background: 'var(--status-deployed-bg)',
                    border: '1px solid var(--status-deployed-border)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                  }}
                >
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', color: 'var(--status-deployed-text)', fontWeight: 700, fontSize: '1.02rem' }}>
                    <CheckCircle2 size={20} />
                    <span>Enquiry Submitted</span>
                  </div>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-body)', lineHeight: 1.65 }}>
                    Thank you, <strong>{name}</strong>. Your enquiry regarding <strong>{reason}</strong> has been transmitted to {PERSONAL_INFO.email}.
                  </p>
                  <div>
                    <button type="button" onClick={handleReset} className="btn-secondary" style={{ fontSize: '0.82rem', padding: '0.55rem 1rem' }}>
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* STEP 01 — Purpose */}
                  {step === 1 && (
                    <>
                      <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.22rem', fontWeight: 700, color: 'var(--text-heading)' }}>
                        What brings you here?
                      </h3>
                      <div className="enquiry-choice-grid">
                        {ENQUIRY_REASONS.map((item) => {
                          const selected = reason === item.label;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setReason(item.label)}
                              aria-pressed={selected}
                              className={`enquiry-choice-btn ${selected ? 'enquiry-choice-btn--selected' : ''}`}
                            >
                              <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.64rem', letterSpacing: '0.09em', color: 'var(--accent-text)', fontWeight: 600 }}>
                                {item.tag}
                              </span>
                              <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                                {item.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}

                  {/* STEP 02 — Organization */}
                  {step === 2 && (
                    <>
                      <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.22rem', fontWeight: 700, color: 'var(--text-heading)' }}>
                        Tell me about your organization.
                      </h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
                        <div>
                          <label htmlFor="enq-company" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem', color: 'var(--text-heading)' }}>
                            Company or institution <span style={{ color: 'var(--text-faint)', fontWeight: 400 }}>(optional)</span>
                          </label>
                          <input
                            id="enq-company"
                            type="text"
                            placeholder="e.g., Acme Systems / Independent"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            className="form-input"
                          />
                        </div>
                        <div>
                          <label htmlFor="enq-website" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem', color: 'var(--text-heading)' }}>
                            Website <span style={{ color: 'var(--text-faint)', fontWeight: 400 }}>(optional)</span>
                          </label>
                          <input
                            id="enq-website"
                            type="url"
                            placeholder="https://organization.com"
                            value={website}
                            onChange={(e) => setWebsite(e.target.value)}
                            className="form-input"
                          />
                        </div>
                        <div>
                          <label htmlFor="enq-role" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem', color: 'var(--text-heading)' }}>
                            Your role <span style={{ color: 'var(--text-faint)', fontWeight: 400 }}>(optional)</span>
                          </label>
                          <input
                            id="enq-role"
                            type="text"
                            placeholder="e.g., Engineering Manager, Recruiter, Founder"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className="form-input"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* STEP 03 — Discussion Details */}
                  {step === 3 && (
                    <>
                      <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.22rem', fontWeight: 700, color: 'var(--text-heading)' }}>
                        What would you like to discuss?
                      </h3>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                        {ENQUIRY_TOPICS.map((topic) => {
                          const active = topics.includes(topic);
                          return (
                            <button
                              key={topic}
                              type="button"
                              onClick={() => toggleTopic(topic)}
                              aria-pressed={active}
                              className={`filter-tab ${active ? 'filter-tab--active' : ''}`}
                            >
                              {topic}
                            </button>
                          );
                        })}
                      </div>
                      <div>
                        <label htmlFor="enq-message" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem', color: 'var(--text-heading)' }}>
                          Details *
                        </label>
                        <textarea
                          id="enq-message"
                          rows={5}
                          placeholder="Share the role scope, project goals, technology requirements, or collaboration context..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="form-input"
                          style={{ resize: 'vertical' }}
                          required
                        />
                      </div>
                    </>
                  )}

                  {/* STEP 04 — Contact Info */}
                  {step === 4 && (
                    <>
                      <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.22rem', fontWeight: 700, color: 'var(--text-heading)' }}>
                        Your contact information.
                      </h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
                        <div>
                          <label htmlFor="enq-name" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem', color: 'var(--text-heading)' }}>
                            Full Name *
                          </label>
                          <input
                            id="enq-name"
                            type="text"
                            autoComplete="name"
                            placeholder="Your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="form-input"
                            required
                          />
                        </div>
                        <div>
                          <label htmlFor="enq-email" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem', color: 'var(--text-heading)' }}>
                            Professional Email *
                          </label>
                          <input
                            id="enq-email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@organization.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="form-input"
                            required
                          />
                        </div>
                        <div>
                          <label htmlFor="enq-phone" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem', color: 'var(--text-heading)' }}>
                            Phone Number <span style={{ color: 'var(--text-faint)', fontWeight: 400 }}>(optional)</span>
                          </label>
                          <input
                            id="enq-phone"
                            type="tel"
                            autoComplete="tel"
                            placeholder="+91 ..."
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="form-input"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* STEP 05 — Review & Submit */}
                  {step === 5 && (
                    <>
                      <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.22rem', fontWeight: 700, color: 'var(--text-heading)' }}>
                        Review and submit your enquiry.
                      </h3>
                      <div
                        style={{
                          padding: '1.15rem 1.25rem',
                          borderRadius: '6px',
                          background: 'var(--bg-secondary)',
                          border: '1px solid var(--border-subtle)',
                          display: 'grid',
                          gap: '0.7rem',
                          fontSize: '0.88rem',
                        }}
                      >
                        <div>
                          <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.67rem', color: 'var(--text-faint)', display: 'block' }}>PURPOSE</span>
                          <strong style={{ color: 'var(--text-heading)' }}>{reason}</strong>
                        </div>
                        {(company || role || website) && (
                          <div>
                            <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.67rem', color: 'var(--text-faint)', display: 'block' }}>ORGANIZATION</span>
                            <span style={{ color: 'var(--text-heading)' }}>
                              {[company, role, website].filter(Boolean).join(' · ')}
                            </span>
                          </div>
                        )}
                        <div>
                          <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.67rem', color: 'var(--text-faint)', display: 'block' }}>DISCUSSION ({topics.join(', ') || 'General'})</span>
                          <p style={{ color: 'var(--text-body)', marginTop: '0.15rem', lineHeight: 1.55 }}>{message}</p>
                        </div>
                        <div style={{ paddingTop: '0.55rem', borderTop: '1px solid var(--border-subtle)' }}>
                          <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.67rem', color: 'var(--text-faint)', display: 'block' }}>CONTACT</span>
                          <span style={{ color: 'var(--text-heading)', fontWeight: 600 }}>
                            {name} · {email}{phone ? ` · ${phone}` : ''}
                          </span>
                        </div>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>

            {/* Validation / Delivery Feedback */}
            <div aria-live="polite" style={{ minHeight: stepError || submitState === 'error' ? 'auto' : '0' }}>
              {stepError && (
                <p style={{ fontSize: '0.84rem', color: '#b91c1c', fontWeight: 500 }}>
                  {stepError}
                </p>
              )}
              {submitState === 'error' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', padding: '0.85rem 1rem', borderRadius: '6px', background: 'rgba(185, 28, 28, 0.08)', border: '1px solid rgba(185, 28, 28, 0.25)' }}>
                  <p style={{ fontSize: '0.84rem', color: '#b91c1c', fontWeight: 500 }}>
                    {errorDetail}
                  </p>
                  <a
                    href={buildMailtoHref()}
                    className="btn-secondary"
                    style={{ alignSelf: 'flex-start', padding: '0.48rem 0.9rem', fontSize: '0.8rem' }}
                  >
                    <ExternalLink size={13} />
                    <span>Open Pre-Filled Email to {PERSONAL_INFO.email}</span>
                  </a>
                </div>
              )}
            </div>

            {/* Step Navigation Controls */}
            {submitState !== 'sent' && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={step === 1}
                  className="btn-secondary"
                  style={{ opacity: step === 1 ? 0.45 : 1, cursor: step === 1 ? 'not-allowed' : 'pointer' }}
                >
                  <ArrowLeft size={14} />
                  <span>Previous</span>
                </button>

                {step < 5 ? (
                  <button type="button" onClick={handleNext} className="btn-primary">
                    <span>Next Step</span>
                    <ArrowRight size={14} />
                  </button>
                ) : (
                  <Magnet strength={4}>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary"
                      style={{ opacity: isSubmitting ? 0.72 : 1 }}
                    >
                      <Send size={14} />
                      <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                    </button>
                  </Magnet>
                )}
              </div>
            )}
            </form>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
