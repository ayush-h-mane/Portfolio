import React, { useEffect, useRef, useState } from 'react';
import { Terminal as TerminalIcon, X } from 'lucide-react';
import { lockSmoothScroll, unlockSmoothScroll } from '../utils/smoothScroll';
import {
  EXPERIENCE_ITEMS,
  FEATURED_PROJECTS,
  LEADERSHIP_PROFILE,
  PERSONAL_INFO,
  REAL_CERTIFICATIONS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

interface InteractiveTerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface OutputLine {
  id: string;
  type: 'input' | 'output' | 'error';
  content: React.ReactNode;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({ isOpen, onClose }) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<OutputLine[]>([
    {
      id: 'welcome',
      type: 'output',
      content: (
        <div>
          <span style={{ color: '#60a5fa', fontWeight: 700 }}>
            Ayush H Mane — Interactive Developer CLI
          </span>
          <br />
          Type <strong style={{ color: '#f8fafc' }}>help</strong> to see available commands (
          <code>whoami</code>, <code>projects</code>, <code>skills</code>, <code>experience</code>,{' '}
          <code>leadership</code>, <code>education</code>, <code>contact</code>, <code>resume</code>).
        </div>
      ),
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    lockSmoothScroll();
    window.addEventListener('keydown', onKeyDown);
    setTimeout(() => inputRef.current?.focus(), 80);
    return () => {
      unlockSmoothScroll();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    }

    const next: OutputLine[] = [
      ...history,
      { id: `${Date.now()}-in`, type: 'input', content: `ayush@portfolio:~$ ${inputVal}` },
    ];

    switch (cmd) {
      case 'help':
        next.push({
          id: `${Date.now()}-out`,
          type: 'output',
          content: (
            <div style={{ display: 'grid', gap: '4px' }}>
              <div><strong style={{ color: '#60a5fa' }}>whoami</strong> — Profile summary &amp; focus</div>
              <div><strong style={{ color: '#60a5fa' }}>skills</strong> — 10 technical skill categories</div>
              <div><strong style={{ color: '#60a5fa' }}>projects</strong> — Featured software &amp; AI projects</div>
              <div><strong style={{ color: '#60a5fa' }}>experience</strong> — Internship &amp; freelance work</div>
              <div><strong style={{ color: '#60a5fa' }}>leadership</strong> — Acharya Kannada Vedike leadership</div>
              <div><strong style={{ color: '#60a5fa' }}>education</strong> — B.E. AI &amp; ML (VTU, CGPA 7.35)</div>
              <div><strong style={{ color: '#60a5fa' }}>certifications</strong> — Verified credentials</div>
              <div><strong style={{ color: '#60a5fa' }}>contact</strong> — Email, GitHub, LinkedIn &amp; location</div>
              <div><strong style={{ color: '#60a5fa' }}>resume</strong> — Open resume PDF</div>
              <div><strong style={{ color: '#60a5fa' }}>clear</strong> — Clear terminal</div>
            </div>
          ),
        });
        break;

      case 'whoami':
      case 'about':
        next.push({
          id: `${Date.now()}-out`,
          type: 'output',
          content: (
            <div style={{ display: 'grid', gap: '6px' }}>
              <div style={{ color: '#f8fafc', fontWeight: 700 }}>
                {PERSONAL_INFO.displayName} — {PERSONAL_INFO.title}
              </div>
              <div>{PERSONAL_INFO.tagline}</div>
              <div style={{ color: '#94a3b8' }}>
                {PERSONAL_INFO.location} · {PERSONAL_INFO.education.institution} (CGPA {PERSONAL_INFO.education.cgpa})
              </div>
            </div>
          ),
        });
        break;

      case 'skills':
        next.push({
          id: `${Date.now()}-out`,
          type: 'output',
          content: (
            <div style={{ display: 'grid', gap: '4px' }}>
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.id}>
                  <span style={{ color: '#60a5fa', fontWeight: 600 }}>[{cat.title}]</span>{' '}
                  {cat.skills.map((s) => s.name).join(', ')}
                </div>
              ))}
            </div>
          ),
        });
        break;

      case 'projects':
        next.push({
          id: `${Date.now()}-out`,
          type: 'output',
          content: (
            <div style={{ display: 'grid', gap: '8px' }}>
              {FEATURED_PROJECTS.map((p, i) => (
                <div key={p.id}>
                  <span style={{ color: '#60a5fa', fontWeight: 700 }}>
                    {i + 1}. {p.title}
                  </span>{' '}
                  <span style={{ color: p.status === 'IN DEVELOPMENT' ? '#fbbf24' : '#34d399' }}>
                    [{p.status}]
                  </span>
                  <div style={{ color: '#94a3b8', fontSize: '0.78rem' }}>
                    {p.technologies.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          ),
        });
        break;

      case 'experience':
        next.push({
          id: `${Date.now()}-out`,
          type: 'output',
          content: (
            <div style={{ display: 'grid', gap: '8px' }}>
              {EXPERIENCE_ITEMS.map((exp) => (
                <div key={exp.id}>
                  <div style={{ color: '#60a5fa', fontWeight: 700 }}>
                    {exp.role} — {exp.company} ({exp.period})
                  </div>
                  {exp.bullets.map((b) => (
                    <div key={b} style={{ color: '#cbd5e1' }}>
                      • {b}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ),
        });
        break;

      case 'leadership':
        next.push({
          id: `${Date.now()}-out`,
          type: 'output',
          content: (
            <div style={{ display: 'grid', gap: '4px' }}>
              <div style={{ color: '#60a5fa', fontWeight: 700 }}>
                {LEADERSHIP_PROFILE.position} — {LEADERSHIP_PROFILE.institution}
              </div>
              {LEADERSHIP_PROFILE.contributions.map((b) => (
                <div key={b}>• {b}</div>
              ))}
            </div>
          ),
        });
        break;

      case 'education':
        next.push({
          id: `${Date.now()}-out`,
          type: 'output',
          content: (
            <div style={{ display: 'grid', gap: '4px' }}>
              <div style={{ color: '#60a5fa', fontWeight: 700 }}>{PERSONAL_INFO.education.degree}</div>
              <div>{PERSONAL_INFO.education.institution}</div>
              <div>{PERSONAL_INFO.education.university}</div>
              <div>
                {PERSONAL_INFO.education.period} · CGPA: {PERSONAL_INFO.education.cgpa}
              </div>
            </div>
          ),
        });
        break;

      case 'certifications':
      case 'certs':
        next.push({
          id: `${Date.now()}-out`,
          type: 'output',
          content: (
            <div style={{ display: 'grid', gap: '4px' }}>
              {REAL_CERTIFICATIONS.map((c, idx) => (
                <div key={c.title}>
                  {idx + 1}. <strong style={{ color: '#f8fafc' }}>{c.title}</strong> — {c.issuer}
                  {c.duration ? ` (${c.duration})` : ''}
                </div>
              ))}
            </div>
          ),
        });
        break;

      case 'contact':
        next.push({
          id: `${Date.now()}-out`,
          type: 'output',
          content: (
            <div style={{ display: 'grid', gap: '4px' }}>
              <div>Email: <a href={`mailto:${PERSONAL_INFO.email}`} style={{ color: '#60a5fa' }}>{PERSONAL_INFO.email}</a></div>
              <div>GitHub: <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" style={{ color: '#60a5fa' }}>{PERSONAL_INFO.github}</a></div>
              <div>LinkedIn: <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: '#60a5fa' }}>{PERSONAL_INFO.linkedin}</a></div>
              <div>Location: {PERSONAL_INFO.location}</div>
            </div>
          ),
        });
        break;

      case 'resume':
      case 'cv':
        window.open(PERSONAL_INFO.cvUrl, '_blank', 'noopener,noreferrer');
        next.push({
          id: `${Date.now()}-out`,
          type: 'output',
          content: (
            <div>
              Opening resume PDF:{' '}
              <a
                href={PERSONAL_INFO.cvUrl}
                download="Ayush_H_Mane_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#60a5fa', textDecoration: 'underline' }}
              >
                Ayush_H_Mane_Resume.pdf
              </a>
            </div>
          ),
        });
        break;

      default:
        next.push({
          id: `${Date.now()}-err`,
          type: 'error',
          content: `Command not found: '${inputVal}'. Type 'help' to see available commands.`,
        });
        break;
    }

    setHistory(next);
    setInputVal('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Developer CLI Terminal"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 240,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
        background: 'rgba(15, 23, 42, 0.65)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '720px',
          height: 'min(520px, 85vh)',
          borderRadius: '16px',
          background: '#0b1120',
          border: '1px solid rgba(148, 163, 184, 0.24)',
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.5)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          color: '#e2e8f0',
          fontFamily: 'var(--font-code)',
        }}
      >
        {/* Terminal Title Bar */}
        <div
          style={{
            padding: '0.75rem 1rem',
            background: '#111827',
            borderBottom: '1px solid rgba(148, 163, 184, 0.16)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.8rem', color: '#94a3b8' }}>
            <TerminalIcon size={15} color="#60a5fa" />
            <span>ayush@portfolio — cli</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal"
            style={{
              background: 'transparent',
              border: 'none',
              color: '#94a3b8',
              cursor: 'pointer',
              display: 'inline-flex',
              padding: '4px',
            }}
          >
            <X size={17} />
          </button>
        </div>

        {/* Output History */}
        <div
          data-lenis-prevent
          style={{
            flex: 1,
            padding: '1rem 1.2rem',
            overflowY: 'auto',
            fontSize: '0.82rem',
            lineHeight: 1.65,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
          }}
        >
          {history.map((line) => (
            <div
              key={line.id}
              style={{
                color:
                  line.type === 'input'
                    ? '#93c5fd'
                    : line.type === 'error'
                      ? '#fca5a5'
                      : '#cbd5e1',
              }}
            >
              {line.content}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Prompt Input */}
        <form
          onSubmit={handleCommandSubmit}
          style={{
            padding: '0.75rem 1.2rem',
            borderTop: '1px solid rgba(148, 163, 184, 0.16)',
            background: '#111827',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <span style={{ color: '#60a5fa', fontSize: '0.82rem', fontWeight: 600 }}>
            ayush@portfolio:~$
          </span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type a command (e.g. help, projects, skills)..."
            aria-label="Terminal command input"
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#f8fafc',
              fontSize: '0.82rem',
              fontFamily: 'var(--font-code)',
            }}
          />
        </form>
      </div>
    </div>
  );
};
