/**
 * Central content and configuration data for the QUARDS studio website.
 * Keeping all copy, links, disciplines, and project specs here makes it easy
 * to update site content without touching component markup.
 */

// Link to the founder's personal portfolio; overridden in production via .env
export const PORTFOLIO_URL =
  import.meta.env.VITE_PORTFOLIO_URL?.trim() || 'https://github.com/kolawolebrain9-pixel';

export const QUARDS = {
  // Core studio identity and public contact links
  name: 'QUARDS',
  motto: 'Building scalable and secure systems.',
  email: 'kolawolebrain9@gmail.com',
  location: 'Lagos, NG · Worldwide',
  github: 'https://github.com/kolawolebrain9-pixel',
  linkedin: 'https://www.linkedin.com/in/brain-kolawole-7093b740b/',

  heroSummary:
    'QUARDS is an independent software engineering and security practice founded by Brain Kolawole and structured around four disciplines — designing clear interfaces, building dependable backends, hardening attack surfaces, and automating delivery so products hold up in production.',

  // The four core engineering disciplines, each represented by a playing-card suit
  suits: [
    {
      id: 'heart',
      rank: '01',
      suit: 'heart',
      label: 'UI / UX & Frontend',
      short: 'UI / UX',
      tagline: 'Interfaces people trust on first glance.',
      description:
        'Design systems, responsive web applications, and clean product flows built in React and modern CSS without visual clutter.',
      deliverables: [
        'Product UI & design systems',
        'React 18 / Vite web applications',
        'Accessible, mobile-first layouts',
      ],
      stack: ['React 18', 'Vite', 'Modern CSS', 'Design Systems', 'Accessibility'],
    },
    {
      id: 'club',
      rank: '02',
      suit: 'club',
      label: 'Backend & APIs',
      short: 'Backend',
      tagline: 'Clean services engineered to scale.',
      description:
        'Modular Node.js and Python backends, PostgreSQL schemas, OAuth2 integrations, and resilient REST APIs built for predictable performance.',
      deliverables: [
        'Node.js / Express & Python APIs',
        'PostgreSQL & SQLite data modeling',
        'OAuth2, sessions & webhooks',
      ],
      stack: ['Python 3', 'Node.js', 'Express', 'PostgreSQL', 'SQLite'],
    },
    {
      id: 'spade',
      rank: '03',
      suit: 'spade',
      label: 'Cybersecurity & AppSec',
      short: 'Security',
      tagline: 'Hardened before release, not patched after.',
      description:
        'Threat modeling, API auditing, authenticated encryption at rest, rate limiting, and defensive monitoring baked directly into the architecture.',
      deliverables: [
        'OWASP API security reviews',
        'AES-256-GCM & OAuth hardening',
        'Rate limiting & anomaly detection',
      ],
      stack: ['AppSec', 'AES-256-GCM', 'OWASP API Top 10', 'HMAC-SHA256', 'Audit Logs'],
    },
    {
      id: 'diamond',
      rank: '04',
      suit: 'diamond',
      label: 'Automation & Infrastructure',
      short: 'Systems',
      tagline: 'Repeatable pipelines, zero guesswork.',
      description:
        'Automated test suites, SARIF security gates in GitHub Actions, Dockerized deployments, and practical Python tooling that eliminates manual toil.',
      deliverables: [
        'Automated test & CI/CD gates',
        'Dockerized production builds',
        'Security & ops Python CLIs',
      ],
      stack: ['Python Automation', 'Docker', 'GitHub Actions', 'Linux', 'Pytest'],
    },
  ],

  // Featured live commercial product showcased in the Work section
  flagship: {
    name: 'Vouch (Email Guardian)',
    year: '2026',
    status: 'Live Product · Private Repo',
    liveUrl: 'https://vouch-26h8.onrender.com/',
    previewImage: '/images/vouch-preview.png',
    summary:
      'Passive Gmail phishing defense built at QUARDS. Connects strictly read-only, encrypts OAuth tokens with AES-256-GCM, checks SPF/DKIM/DMARC, Safe Browsing v4, RDAP domain age, and punycode spoofs, and explains threats in calm, plain English without storing email bodies.',
    specs: [
      { key: 'Architecture', val: 'React 18 · Vite · Node.js · Express · PostgreSQL / SQLite' },
      { key: 'Security', val: 'AES-256-GCM · HMAC HttpOnly Sessions · Strict CSP · SPF/DKIM/DMARC · Safe Browsing & RDAP' },
      { key: 'Experience', val: 'Learned Senders · Quorum Scam Signals · Undo Toast · Per-browser Sample Demo' },
    ],
  },

  // Public open-source security repositories listed below the flagship product
  openSource: [
    {
      num: '01',
      name: 'API Sentinel',
      summary: 'Checks web APIs for missing headers, open CORS, weak JWTs, and exposed debug routes, exporting SARIF 2.1.0 for GitHub CI.',
      meta: 'Python · asyncio · SARIF 2.1.0',
      url: 'https://github.com/kolawolebrain9-pixel/api-sentinel',
    },
    {
      num: '02',
      name: 'RelayShield',
      summary: 'Security reverse proxy with 200k+ ops/sec Token Bucket & Sliding Window limiters, progressive 401/403 bans, and HMAC webhook checks.',
      meta: 'Python · Redis Lua · Prometheus',
      url: 'https://github.com/kolawolebrain9-pixel/relay-shield',
    },
    {
      num: '03',
      name: 'PulseSIEM',
      summary: 'Multi-format Nginx/OpenSSH/JSON log analyzer pairing attack signature rules with Modified Z-Score (MAD) spike and entropy detection.',
      meta: 'Python · SQLite · Statistics',
      url: 'https://github.com/kolawolebrain9-pixel/pulse-siem',
    },
    {
      num: '04',
      name: 'ZeroVault',
      summary: 'Zero-knowledge .env secret manager with scrypt + AES-256 AAD client-side encryption, hashed RBAC tokens, and a SHA-256 audit chain.',
      meta: 'Python · scrypt · AES-256 AEAD',
      url: 'https://github.com/kolawolebrain9-pixel/zero-vault',
    },
  ],

  // Four-phase delivery workflow displayed in the Process section
  process: [
    {
      step: '01',
      title: 'Scope & Threat Model',
      detail: 'Define what the system must do, map user flows, and identify the highest-risk abuse cases before writing production code.',
    },
    {
      step: '02',
      title: 'Interface & Data Architecture',
      detail: 'Design clear React layouts alongside clean PostgreSQL schemas, strict auth boundaries, and minimal-privilege APIs.',
    },
    {
      step: '03',
      title: 'Hardened Build & Automated Tests',
      detail: 'Implement backend, frontend, and security controls with real automated tests verifying edge cases, rate limits, and crypto integrity.',
    },
    {
      step: '04',
      title: 'Ship & Monitor',
      detail: 'Containerize, wire CI security gates, and deploy with clean observability so the system stays fast and predictable.',
    },
  ],

  // Founder profile displayed in the Founder section and hero links
  founder: {
    name: 'Brain Kolawole',
    role: 'Founder & Lead Engineer',
    education: 'B.Sc. Physics · University of Lagos (UNILAG)',
    bio: 'QUARDS was founded by Brain Kolawole — a full-stack developer and cybersecurity specialist working across Python, Node.js, React, and AppSec. Combining software engineering with first-principles analytical modeling from Physics, QUARDS focuses on shipping calm, well-tested software that is secure from day one.',
  },
};
