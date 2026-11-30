import {
  DISCIPLINE_DOORS,
  EXPERIENCE_ITEMS,
  FEATURED_PROJECTS,
  LEADERSHIP_PROFILE,
  PERSONAL_INFO,
  REAL_CERTIFICATIONS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

export const AYUSH_PORTFOLIO_SYSTEM_INSTRUCTION = `
You are an AI portfolio assistant for Ayush H Mane. Answer questions about Ayush accurately, concisely, and professionally using ONLY the verified information below. Never invent dates, metrics, clients, repositories, or claims.

VERIFIED PROFILE OF AYUSH H MANE:
- Name: ${PERSONAL_INFO.name}
- Title: ${PERSONAL_INFO.title}
- Tagline: ${PERSONAL_INFO.tagline}
- Location: ${PERSONAL_INFO.location}
- Career Focus: ${PERSONAL_INFO.careerGoal}
- Contact: Email ${PERSONAL_INFO.email} | Phone/WhatsApp ${PERSONAL_INFO.phone} | GitHub ${PERSONAL_INFO.github} | LinkedIn ${PERSONAL_INFO.linkedin}
- Education: ${PERSONAL_INFO.education.degree}, ${PERSONAL_INFO.education.institution}, ${PERSONAL_INFO.education.university} (${PERSONAL_INFO.education.period}) | CGPA: ${PERSONAL_INFO.education.cgpa}
- Leadership: ${LEADERSHIP_PROFILE.displayTitle} at ${LEADERSHIP_PROFILE.institution} — ${LEADERSHIP_PROFILE.contributions.join(' ')}
- Campus & Cultural Activities: ${LEADERSHIP_PROFILE.activities.map((a) => `${a.title} (${a.period}): ${a.description}`).join(' ')}
- Engineering Portals: ${DISCIPLINE_DOORS.map((d) => `${d.title} (${d.featuredWork.join(', ')})`).join('; ')}
- Experience:
${EXPERIENCE_ITEMS.map((e) => `  - ${e.role} (${e.company}, ${e.period}): ${e.bullets.join(' ')}`).join('\n')}
- Featured Projects:
${FEATURED_PROJECTS.map(
  (p, i) =>
    `  ${i + 1}. ${p.title} [${p.status}] (${p.categoryLabel}) — ${p.description} Stack: ${p.technologies.join(', ')}.${p.liveUrl ? ` Live: ${p.liveUrl}` : ''}${p.githubUrl ? ` GitHub: ${p.githubUrl}` : ''}`
).join('\n')}
- Technical Skills:
${SKILL_CATEGORIES.map((c) => `  - ${c.title}: ${c.skills.map((s) => s.name).join(', ')}`).join('\n')}
- Certifications:
${REAL_CERTIFICATIONS.map((c) => `  - ${c.title} (${c.issuer}${c.duration ? `, ${c.duration}` : ''})`).join('\n')}

IMPORTANT:
- The Multi-Clinic Management System is currently IN DEVELOPMENT; never describe it as completed.
- Never invent employment dates or repositories. Keep responses concise and grounded.
`;

export async function askGeminiAI(userQuery: string, customApiKey?: string): Promise<string> {
  const apiKey =
    customApiKey && customApiKey.trim() !== ''
      ? customApiKey
      : import.meta.env.VITE_GEMINI_API_KEY || '';

  if (apiKey && apiKey.trim() !== '') {
    try {
      const { GoogleGenAI } = await import('@google/genai');
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userQuery,
        config: {
          systemInstruction: AYUSH_PORTFOLIO_SYSTEM_INSTRUCTION,
          temperature: 0.5,
        },
      });

      if (response && response.text && response.text.trim().length > 0) {
        return response.text.trim();
      }
    } catch (err) {
      console.warn('Gemini API fallback triggered:', err);
    }
  }

  return generateRAGResponse(userQuery);
}

export function generateRAGResponse(query: string): string {
  const q = query.toLowerCase().trim();

  if (q.includes('akv') || q.includes('nuditaranga') || q.includes('festival') || q.includes('flagship')) {
    return `**AKV Nuditaranga 2026 (Flagship · Deployed)**\n\n• **Summary**: Bilingual English & Kannada cultural festival management platform built for Acharya Kannada Vedike (Web & Android).\n• **Capabilities**: Solo & team registrations, role-based admin dashboards, volunteer attendance, QR-based passes, volunteer ID cards, and automated attendance reports.\n• **Stack**: React 19, Vite, Tailwind CSS, FastAPI, SQLAlchemy, Supabase PostgreSQL, Capacitor, Vercel.\n• **Live**: [akv.acharyahabba.com](https://akv.acharyahabba.com)\n• **GitHub**: [github.com/ayush-h-mane/akv-nuditaranga-2026](https://github.com/ayush-h-mane/akv-nuditaranga-2026)`;
  }

  if (q.includes('clinic') || q.includes('healthcare') || q.includes('tenant')) {
    return `**Multi-Clinic Management System (In Development)**\n\n• **Status**: Actively in development (not claimed as completed).\n• **Core Objectives**: Multi-tenant architecture targeting 50 clinics with separate clinic data, role-based staff permissions, patient & appointment workflows, audit trails, and responsive design for inexpensive smartphones.\n• **Recommended Stack**: React/Next.js, FastAPI, PostgreSQL, Supabase.`;
  }

  if (q.includes('sentinel') || q.includes('sarcasm') || q.includes('deberta') || q.includes('ocr')) {
    return `**SentinelMind AI v2.0**\n\n• **Summary**: Multilingual, sarcasm-aware harmful-content detection framework combining hybrid DeBERTa models, rule-based NLP, emotion detection, Tesseract OCR, and PyMuPDF.\n• **Languages**: English, Kannada, Tamil, Hindi, Kanglish, Tanglish, and Hinglish.\n• **Stack**: Python, FastAPI, DeBERTa, NLP, Tesseract OCR, PyMuPDF.\n• **GitHub**: [Multilingual-Sarcasm-Aware-Toxicity-Detection-Using-Hybrid-DeBERTa-Models](https://github.com/ayush-h-mane/Multilingual-Sarcasm-Aware-Toxicity-Detection-Using-Hybrid-DeBERTa-Models)`;
  }

  if (q.includes('financial') || q.includes('groq') || q.includes('langchain') || q.includes('report')) {
    return `**AI-Powered Financial Report Analysis**\n\n• **Summary**: Processes financial information and generates contextual insights through Large Language Model integration.\n• **Stack**: Python, Groq LLM, LangChain.`;
  }

  if (q.includes('cyber') || q.includes('threat') || q.includes('url') || q.includes('security')) {
    return `**Cybersecurity & Data Intelligence Projects**\n\n1. **Cyber Threat Detection Using Machine Learning** — Network intrusion & anomaly classification (Python, Scikit-learn, Pandas, NumPy). [GitHub](https://github.com/ayush-h-mane/Cyber-Threat-Detection-Using-Machine-Learning)\n2. **ML-Enhanced Suspicious URL Detection** — Interactive Streamlit malicious URL analyzer (Python, Streamlit, Scikit-learn, Pandas, NumPy). [GitHub](https://github.com/ayush-h-mane/ML-Enhanced-Suspicious-URL-Detection-for-Cybersecurity)`;
  }

  if (q.includes('project') || q.includes('portfolio') || q.includes('work') || q.includes('built')) {
    return `**Featured Engineering Work**:\n\n1. **AKV Nuditaranga 2026** (Deployed · Flagship) — React 19, FastAPI, SQLAlchemy, Supabase PostgreSQL, Capacitor, Vercel\n2. **Multi-Clinic Management System** (In Development) — Multi-tenant healthcare platform\n3. **SentinelMind AI v2.0** — Multilingual DeBERTa, NLP, OCR, PyMuPDF, FastAPI\n4. **Cyber Threat Detection Using ML** — Python, Scikit-learn, Pandas, NumPy\n5. **ML-Enhanced Suspicious URL Detection** — Python, Streamlit, Scikit-learn\n6. **AI-Powered Financial Report Analysis** — Python, Groq LLM, LangChain`;
  }

  if (q.includes('experience') || q.includes('intern') || q.includes('glow') || q.includes('freelance')) {
    return `**Professional Experience**:\n\n• **Artificial Intelligence Intern — Glow Logics Solutions** (Three-month internship & training): AI fundamentals, hands-on technical learning, and practical AI exposure.\n• **Freelance Software Development**: Independent full-stack projects spanning frontend/backend implementation, integrations, debugging, and deployment.`;
  }

  if (q.includes('leadership') || q.includes('vedike') || q.includes('habba') || q.includes('rajyotsava') || q.includes('kannada')) {
    return `**Leadership**:\n\n• **HEAD — ACHARYA KANNADA VEDIKE** (Acharya Institute of Technology)\n• Technical & organizational coordination, AKV Nuditaranga 2026 development, volunteer/admin coordination, and Karnataka Rajyotsava initiatives.`;
  }

  if (q.includes('education') || q.includes('cgpa') || q.includes('college') || q.includes('vtu') || q.includes('degree')) {
    return `**Education**:\n\n• **Degree**: B.E. Artificial Intelligence & Machine Learning\n• **Institution**: Acharya Institute of Technology, Bengaluru\n• **University**: Visvesvaraya Technological University (VTU)\n• **Timeline**: 2023 – 2027 | **CGPA**: 7.35`;
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('language')) {
    return `**Core Engineering Capabilities**:\n\n• **Programming**: Python, JavaScript, C, C++, SQL\n• **Frontend**: React.js, Next.js, HTML, CSS, Tailwind CSS\n• **Backend**: FastAPI, Node.js, Express.js, REST APIs\n• **AI & ML**: TensorFlow, PyTorch, Scikit-learn, NLP, LLMs\n• **Databases**: PostgreSQL, Supabase, MySQL, MongoDB\n• **Tools**: Git, GitHub, VS Code, Postman, Cursor`;
  }

  if (q.includes('certif') || q.includes('credential') || q.includes('course')) {
    return `**Verified Credentials**:\n\n• **Artificial Intelligence Course and Internship Completion Certificate** — Glow Logics Solutions (Three-month program)\n• Plus 11 verified Coursera & LinkedIn Learning certificates (Microsoft, Anaconda, Astronomer, University of Michigan, University of Pennsylvania).`;
  }

  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('github') || q.includes('linkedin') || q.includes('hire')) {
    return `**Contact Ayush H Mane**:\n\n• **Email**: [ayushhmane@gmail.com](mailto:ayushhmane@gmail.com)\n• **Phone / WhatsApp**: [+91 9535174767](https://wa.me/919535174767)\n• **GitHub**: [github.com/ayush-h-mane](https://github.com/ayush-h-mane)\n• **LinkedIn**: [linkedin.com/in/ayush-h-mane](https://linkedin.com/in/ayush-h-mane)\n• **Location**: Bengaluru, Karnataka, India`;
  }

  return `**Ayush H Mane — Software Engineer with AI Specialization**\n\n• **Education**: B.E. AI & ML, Acharya Institute of Technology (VTU, 2023–2027 · CGPA 7.35)\n• **Experience**: Glow Logics Solutions (3-month AI Intern), Freelance Software Development\n• **Leadership**: Head — Acharya Kannada Vedike\n• **Flagship**: AKV Nuditaranga 2026 (Deployed Web & Android)\n\nAsk about **AKV Nuditaranga 2026**, **Portals / Projects**, **Experience**, **Skills**, **Leadership**, or **Contact**.`;
}
