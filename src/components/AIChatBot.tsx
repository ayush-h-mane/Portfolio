import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Bot, Copy, Check, Key, Send, Trash2, X } from 'lucide-react';
import { askGeminiAI } from '../utils/ragEngine';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ActionItem {
  label: string;
  type: 'download_resume' | 'scroll_section' | 'open_url' | 'ask_question';
  payload?: string;
}

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  actions?: ActionItem[];
}

const QUICK_PROMPTS = [
  'Tell me about AKV Nuditaranga 2026',
  'What is your tech stack?',
  'Tell me about your AI & ML projects',
  'Experience & leadership',
  'How can I contact Ayush?',
];

export const AIChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [apiKey, setApiKey] = useState('');
  const [showKeyInput, setShowKeyInput] = useState(false);

  const initialMessage: Message = {
    id: 'welcome',
    sender: 'bot',
    text: "Hello! I'm Ayush's portfolio assistant. Ask me about **AKV Nuditaranga 2026**, his AI/ML projects, technical stack, education, leadership, or contact details.",
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    actions: [
      { label: 'AKV Nuditaranga 2026', type: 'ask_question', payload: 'Tell me about AKV Nuditaranga 2026' },
      { label: 'View Projects', type: 'scroll_section', payload: 'projects' },
      { label: 'Download Resume', type: 'download_resume' },
    ],
  };

  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isOpen]);

  const getContextualActions = (query: string): ActionItem[] => {
    const q = query.toLowerCase();
    if (q.includes('project') || q.includes('akv') || q.includes('clinic') || q.includes('sentinel')) {
      return [
        { label: 'Go to Projects', type: 'scroll_section', payload: 'projects' },
        { label: 'GitHub Profile', type: 'open_url', payload: PERSONAL_INFO.github },
      ];
    }
    if (q.includes('contact') || q.includes('email') || q.includes('hire')) {
      return [
        { label: 'Go to Contact', type: 'scroll_section', payload: 'contact' },
        { label: 'LinkedIn', type: 'open_url', payload: PERSONAL_INFO.linkedin },
      ];
    }
    return [
      { label: 'Download Resume', type: 'download_resume' },
      { label: 'Contact Ayush', type: 'scroll_section', payload: 'contact' },
    ];
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend ?? inputMessage).trim();
    if (!text || isTyping) return;

    const userMsg: Message = {
      id: `${Date.now()}-u`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setIsTyping(true);

    try {
      const reply = await askGeminiAI(text, apiKey);
      const botMsg: Message = {
        id: `${Date.now()}-b`,
        sender: 'bot',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actions: getContextualActions(text),
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleActionClick = (action: ActionItem) => {
    switch (action.type) {
      case 'download_resume':
        window.open(PERSONAL_INFO.cvUrl, '_blank', 'noopener,noreferrer');
        break;
      case 'scroll_section': {
        const targetId = action.payload;
        if (targetId) {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }
        break;
      }
      case 'open_url':
        if (action.payload) {
          window.open(action.payload, '_blank', 'noopener,noreferrer');
        }
        break;
      case 'ask_question':
        if (action.payload) {
          handleSendMessage(action.payload);
        }
        break;
    }
  };

  const renderFormattedText = (text: string) => {
    const parts = text.split(/(\[.*?\]\(.*?\))/g);
    return parts.map((part, i) => {
      const match = part.match(/^\[(.*?)\]\((.*?)\)$/);
      if (match) {
        return (
          <a
            key={i}
            href={match[2]}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--accent-text)', textDecoration: 'underline', fontWeight: 600 }}
          >
            {match[1]}
          </a>
        );
      }

      const boldParts = part.split(/(\*\*.*?\*\*)/g);
      return (
        <React.Fragment key={i}>
          {boldParts.map((sub, j) => {
            if (sub.startsWith('**') && sub.endsWith('**')) {
              return (
                <strong key={j} style={{ color: 'var(--text-heading)', fontWeight: 700 }}>
                  {sub.slice(2, -2)}
                </strong>
              );
            }
            return sub;
          })}
        </React.Fragment>
      );
    });
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="ai-fab-anchor" style={{ position: 'fixed', bottom: '22px', right: '22px', zIndex: 140 }}>
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open AI Portfolio Assistant"
          className="ai-fab-btn"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            padding: '0.7rem 1.05rem',
            borderRadius: '999px',
            border: '1px solid var(--accent-border)',
            background: 'var(--accent)',
            color: '#FFFFFF',
            fontSize: '0.84rem',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: 'var(--shadow-lg)',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          }}
        >
          <Bot size={18} />
          <span className="ai-fab-label">Ask AI</span>
        </button>
      ) : (
        <div
          role="dialog"
          aria-label="Portfolio AI Assistant"
          data-lenis-prevent
          style={{
            width: 'min(390px, calc(100vw - 32px))',
            height: 'min(540px, calc(100vh - 96px))',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-strong)',
            borderRadius: '18px',
            boxShadow: 'var(--shadow-lg)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: '0.9rem 1.1rem',
              borderBottom: '1px solid var(--border-subtle)',
              background: 'var(--bg-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <span
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '9px',
                  background: 'var(--accent)',
                  color: '#ffffff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Bot size={17} />
              </span>
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-heading)' }}>
                  Portfolio Assistant
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Ask about Ayush&apos;s work &amp; skills
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <button
                type="button"
                onClick={() => setShowKeyInput((prev) => !prev)}
                className="icon-btn"
                style={{ width: '32px', height: '32px' }}
                title="Optional Gemini API Key"
                aria-label="Configure optional Gemini API key"
              >
                <Key size={14} />
              </button>
              <button
                type="button"
                onClick={() => setMessages([initialMessage])}
                className="icon-btn"
                style={{ width: '32px', height: '32px' }}
                title="Clear conversation"
                aria-label="Clear conversation"
              >
                <Trash2 size={14} />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="icon-btn"
                style={{ width: '32px', height: '32px' }}
                title="Close assistant"
                aria-label="Close assistant"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {showKeyInput && (
            <div
              style={{
                padding: '0.65rem 1rem',
                borderBottom: '1px solid var(--border-subtle)',
                background: 'var(--bg-page)',
              }}
            >
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Optional Gemini API key (local answers work without one)"
                aria-label="Optional Gemini API key"
                className="form-input"
                style={{ padding: '0.45rem 0.7rem', fontSize: '0.78rem' }}
              />
            </div>
          )}

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem',
              background: 'var(--bg-page)',
            }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                }}
              >
                <div
                  style={{
                    maxWidth: '90%',
                    padding: '0.72rem 0.9rem',
                    borderRadius: '14px',
                    background: msg.sender === 'user' ? 'var(--accent)' : 'var(--bg-surface)',
                    border: msg.sender === 'user' ? 'none' : '1px solid var(--border-subtle)',
                    color: msg.sender === 'user' ? '#ffffff' : 'var(--text-body)',
                    fontSize: '0.84rem',
                    lineHeight: 1.55,
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {msg.sender === 'user' ? msg.text : renderFormattedText(msg.text)}

                  {msg.sender === 'bot' && msg.actions && msg.actions.length > 0 && (
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '0.4rem',
                        marginTop: '0.65rem',
                        paddingTop: '0.6rem',
                        borderTop: '1px solid var(--border-subtle)',
                      }}
                    >
                      {msg.actions.map((act) => (
                        <button
                          key={act.label}
                          type="button"
                          onClick={() => handleActionClick(act)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.28rem',
                            padding: '0.28rem 0.6rem',
                            borderRadius: '999px',
                            border: '1px solid var(--accent-border)',
                            background: 'var(--accent-soft)',
                            color: 'var(--accent-text)',
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          <span>{act.label}</span>
                          <ArrowRight size={11} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    marginTop: '0.25rem',
                    fontSize: '0.68rem',
                    color: 'var(--text-faint)',
                  }}
                >
                  <span>{msg.timestamp}</span>
                  {msg.sender === 'bot' && (
                    <button
                      type="button"
                      onClick={() => handleCopy(msg.id, msg.text)}
                      aria-label="Copy response"
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-faint)',
                        cursor: 'pointer',
                        display: 'inline-flex',
                      }}
                    >
                      {copiedId === msg.id ? <Check size={12} color="var(--accent-text)" /> : <Copy size={12} />}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Thinking...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompt Suggestions */}
          <div
            style={{
              padding: '0.55rem 0.85rem',
              borderTop: '1px solid var(--border-subtle)',
              background: 'var(--bg-surface)',
              display: 'flex',
              gap: '0.4rem',
              overflowX: 'auto',
            }}
          >
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp}
                type="button"
                onClick={() => handleSendMessage(qp)}
                style={{
                  whiteSpace: 'nowrap',
                  padding: '0.3rem 0.65rem',
                  borderRadius: '999px',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-subtle)',
                  color: 'var(--text-body)',
                  fontSize: '0.73rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            style={{
              padding: '0.75rem 0.85rem',
              borderTop: '1px solid var(--border-subtle)',
              background: 'var(--bg-surface)',
              display: 'flex',
              gap: '0.5rem',
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask about projects, skills, or contact..."
              aria-label="Ask portfolio assistant"
              className="form-input"
              style={{ padding: '0.55rem 0.85rem', fontSize: '0.84rem' }}
            />
            <button
              type="submit"
              className="btn-primary"
              aria-label="Send question"
              style={{ padding: '0.55rem 0.85rem', borderRadius: '10px' }}
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
