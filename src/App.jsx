/**
 * Root single-page application for the QUARDS studio website.
 *
 * Sections rendered in order:
 * 1. Sticky navbar with theme switcher, scroll-progress bar, and mobile drawer
 * 2. Hero with interactive 3D-tilting monolith and four auto-orbiting suit buttons
 * 3. Seamless looping marquee ticker
 * 4. 01 / The Four Suits — interactive foil-sheen discipline cards
 * 5. 02 / Products & Labs — Vouch flagship showcase + open-source security tools
 * 6. 03 / Process — four-step engineering workflow
 * 7. 04 / Founder — founder bio and portfolio link
 * 8. 05 / Engagement — discipline selector + spam-protected contact form
 */
import { useEffect, useRef, useState } from 'react';
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCheck,
  IconClose,
  IconCopy,
  IconMail,
  IconMenu,
  IconMoon,
  IconSend,
  IconSun,
  QuardsMark,
  SuitIcon,
} from './components/Icons';
import { PORTFOLIO_URL, QUARDS } from './data/quards';

// Top-level navigation items; `id` matches each section's DOM id for scroll-spy highlighting
const NAV = [
  { id: 'disciplines', href: '#disciplines', label: 'Disciplines' },
  { id: 'work', href: '#work', label: 'Work' },
  { id: 'process', href: '#process', label: 'Process' },
  { id: 'founder', href: '#founder', label: 'Founder' },
  { id: 'contact', href: '#contact', label: 'Contact' },
];

// Clockwise order used when the hero monolith automatically cycles through suits
const SUIT_CYCLE = ['spade', 'heart', 'club', 'diamond'];

// Maps each suit to its compass CSS class around the central monolith ring
const ORBIT_POSITIONS = {
  spade: 'north',
  heart: 'east',
  club: 'south',
  diamond: 'west',
};

/**
 * Resolves the initial color theme so React state stays in sync with the
 * `data-theme` attribute already applied by `public/theme-init.js`.
 */
function getInitialTheme() {
  if (typeof document !== 'undefined' && document.documentElement.dataset.theme) {
    return document.documentElement.dataset.theme;
  }
  try {
    const saved = localStorage.getItem('quards-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

export default function App() {
  // Theme and mobile navigation drawer state
  const [theme, setTheme] = useState(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);

  // Sync theme changes to the DOM attribute (drives CSS variables) and localStorage
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('quards-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }

  // Hero monolith orbit & scroll-tracking state
  const [activeSuitId, setActiveSuitId] = useState('spade');
  const [orbitPaused, setOrbitPaused] = useState(false);
  const [activeNavId, setActiveNavId] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);

  // Contact form state (`website` is a hidden honeypot field for bots)
  const [selectedSuits, setSelectedSuits] = useState(['spade', 'club']);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const copyTimerRef = useRef(null);
  const abortControllerRef = useRef(null);

  const activeSuit = QUARDS.suits.find((s) => s.id === activeSuitId) || QUARDS.suits[0];

  // Auto-advance the highlighted suit every 4.5s unless reduced motion is set or the user interacted
  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || orbitPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveSuitId((curr) => {
        const idx = SUIT_CYCLE.indexOf(curr);
        return SUIT_CYCLE[(idx + 1) % SUIT_CYCLE.length];
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [orbitPaused]);

  // Track vertical scroll percentage for the top progress bar and highlight the current nav section
  useEffect(() => {
    let rafId = null;

    function updateScroll() {
      rafId = null;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(100, (window.scrollY / maxScroll) * 100));

      // Mark the last section whose top edge has scrolled past 160px from the viewport top
      let current = '';
      for (const item of NAV) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = item.id;
        }
      }
      setActiveNavId(current);
    }

    function onScroll() {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateScroll);
    }

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // One-shot scroll-reveal animation: adds `.is-visible` when each `.reveal` block enters the viewport
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -30px 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /**
   * Updates CSS custom properties (--tx, --ty) from normalized pointer position
   * so the hero monolith tilts smoothly in 3D without triggering React re-renders.
   */
  function handleMonolithMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    e.currentTarget.style.setProperty('--tx', `${(0.5 - py) * 14}deg`);
    e.currentTarget.style.setProperty('--ty', `${(px - 0.5) * 14}deg`);
  }

  function handleMonolithLeave(e) {
    e.currentTarget.style.setProperty('--tx', '0deg');
    e.currentTarget.style.setProperty('--ty', '0deg');
  }

  /**
   * Drives both the metallic foil spotlight (--mx, --my) and subtle 3D tilt
   * (--rx, --ry) on each discipline card as the pointer moves across it.
   */
  function handleCardMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    e.currentTarget.style.setProperty('--mx', `${px * 100}%`);
    e.currentTarget.style.setProperty('--my', `${py * 100}%`);
    e.currentTarget.style.setProperty('--rx', `${(0.5 - py) * 7}deg`);
    e.currentTarget.style.setProperty('--ry', `${(px - 0.5) * 7}deg`);
  }

  function handleCardLeave(e) {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  }

  // Adds or removes a discipline suit from the contact form's scope selector
  function toggleSuit(id) {
    setSelectedSuits((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  // Copies the studio email to clipboard, falling back to mailto: if clipboard access fails
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(QUARDS.email);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2000);
    } catch {
      window.location.href = `mailto:${QUARDS.email}`;
    }
  }

  // Builds a pre-filled mailto: link used as a fallback when direct form submission fails
  function buildMailtoHref() {
    const scope = selectedSuits.length ? `Suits: ${selectedSuits.join(', ')}\n` : '';
    const subject = encodeURIComponent(`QUARDS Project Inquiry from ${form.name.trim() || 'Client'}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n${scope}\n${form.message.trim()}`
    );
    return `mailto:${QUARDS.email}?subject=${subject}&body=${body}`;
  }

  /**
   * Validates and submits the project inquiry form via JSON POST (FormSubmit by default,
   * or a custom endpoint via `VITE_CONTACT_ENDPOINT`). Silently accepts honeypot bot fills.
   */
  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg('');

    // Honeypot check: if a bot filled the hidden field, pretend submission succeeded
    if (form.website) {
      setStatus('success');
      return;
    }

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setErrorMsg('Please enter your name, email address, and project brief.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setStatus('sending');

    const customEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();
    let isFormSubmit = !customEndpoint;
    if (customEndpoint) {
      try {
        const { hostname } = new URL(customEndpoint, window.location.origin);
        isFormSubmit = hostname === 'formsubmit.co' || hostname.endsWith('.formsubmit.co');
      } catch {
        isFormSubmit = false;
      }
    }
    const endpoint =
      customEndpoint ||
      `https://formsubmit.co/ajax/${encodeURIComponent(QUARDS.email)}`;

    const payload = {
      name,
      email,
      disciplines: selectedSuits.join(', ') || 'General',
      message,
      ...(isFormSubmit
        ? {
            _replyto: email,
            _subject: `QUARDS Project Brief from ${name}`,
            _template: 'table',
          }
        : {}),
    };

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Could not deliver message right now.');
      }
      setStatus('success');
    } catch (err) {
      setStatus('error');
      if (err?.name === 'AbortError') {
        setErrorMsg('Request timed out. Please try again or use the email button below.');
      } else {
        setErrorMsg(err?.message || 'Direct delivery failed. Use the email button below instead.');
      }
    } finally {
      window.clearTimeout(timeoutId);
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
    }
  }

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#top" className="brand" aria-label="QUARDS home">
            <QuardsMark size={32} />
            <span className="brand-word">QUARDS</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${activeNavId === item.id ? 'active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              className="icon-btn theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <IconSun size={16} /> : <IconMoon size={16} />}
            </button>
            <a href="#contact" className="btn btn-primary nav-cta-desktop" style={{ height: 34, padding: '0 14px' }}>
              Start a project
            </a>
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <IconClose size={18} /> : <IconMenu size={18} />}
            </button>
          </div>
        </div>

        <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />

        <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
          <div className="mobile-drawer-links">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section id="top" className="hero">
          <div className="container" style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
            <div className="hero-main">
              <div>
                <div className="hero-eyebrow">
                  <span className="hero-dot" aria-hidden="true" />
                  <span>QUARDS STUDIO · {QUARDS.location}</span>
                </div>

                <h1 className="hero-title">
                  Building <span className="serif">scalable</span> and secure systems.
                </h1>

                <p className="hero-summary">{QUARDS.heroSummary}</p>

                <div className="hero-actions">
                  <a href="#contact" className="btn btn-primary">
                    Start an engagement
                    <IconArrowRight size={15} />
                  </a>
                  <a href="#disciplines" className="btn btn-ghost">
                    Explore the four suits
                  </a>
                </div>

                <div className="hero-links">
                  <a href={QUARDS.flagship.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-link">
                    Vouch Live Product
                    <IconArrowUpRight size={14} />
                  </a>
                  <a href={QUARDS.github} target="_blank" rel="noopener noreferrer" className="inline-link">
                    GitHub Labs
                    <IconArrowUpRight size={14} />
                  </a>
                  <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" className="inline-link">
                    Founder: {QUARDS.founder.name}
                    <IconArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              {/* Interactive Diamond-Q Monolith & 4 Orbital Suits */}
              <div className="monolith-stage">
                <div
                  className="monolith-ring"
                  onPointerMove={handleMonolithMove}
                  onPointerLeave={(e) => {
                    handleMonolithLeave(e);
                    setOrbitPaused(false);
                  }}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                      setOrbitPaused(false);
                    }
                  }}
                >
                  <div className="monolith-compass" aria-hidden="true" />
                  <div
                    className={`monolith-beam ${ORBIT_POSITIONS[activeSuit.suit]}`}
                    aria-hidden="true"
                  />

                  <picture style={{ display: 'contents' }}>
                    <source srcSet="/brand/quards-monolith.webp" type="image/webp" />
                    <img
                      src="/brand/quards-monolith.png"
                      alt="QUARDS machined titanium four-quarter Q logo"
                      className="monolith-emblem"
                      width={244}
                      height={244}
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                    />
                  </picture>

                  {QUARDS.suits.map((suit) => (
                    <button
                      key={suit.id}
                      type="button"
                      className={`orbit-btn ${ORBIT_POSITIONS[suit.suit]} ${activeSuitId === suit.id ? 'active' : ''}`}
                      onMouseEnter={() => {
                        setOrbitPaused(true);
                        setActiveSuitId(suit.id);
                      }}
                      onFocus={() => {
                        setOrbitPaused(true);
                        setActiveSuitId(suit.id);
                      }}
                      onClick={() => {
                        setOrbitPaused(true);
                        setActiveSuitId(suit.id);
                      }}
                      aria-label={`Inspect ${suit.label}`}
                      aria-pressed={activeSuitId === suit.id}
                      title={suit.label}
                    >
                      <SuitIcon suit={suit.suit} size={24} />
                    </button>
                  ))}
                </div>

                <div className="monolith-readout" aria-live="polite">
                  <div className="readout-kicker">SUIT {activeSuit.rank} // {activeSuit.short}</div>
                  <div className="readout-title">{activeSuit.label}</div>
                  <div className="readout-sub">{activeSuit.tagline}</div>
                  <div className="readout-stack">{activeSuit.stack.slice(0, 4).join(' · ')}</div>
                </div>
              </div>
            </div>

            <div className="hero-foot">
              <span>01 UI/UX · 02 BACKEND · 03 SECURITY · 04 AUTOMATION</span>
              <a href="#disciplines" className="inline-link" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px' }}>
                Scroll to disciplines ↓
              </a>
            </div>
          </div>
        </section>

        {/* Seamless scrolling ticker: duplicated twice so CSS translateX(-50%) loops cleanly */}
        <div className="ticker-band" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((dup) => (
              <span key={dup}>
                <span>QUARDS</span>
                <span className="ticker-sep">/</span>
                <span>BUILDING SCALABLE AND SECURE SYSTEMS</span>
                <span className="ticker-sep">/</span>
                <span>UI &amp; UX</span>
                <span className="ticker-sep">·</span>
                <span>BACKEND &amp; APIS</span>
                <span className="ticker-sep">·</span>
                <span>CYBERSECURITY</span>
                <span className="ticker-sep">·</span>
                <span>AUTOMATION &amp; INFRA</span>
                <span className="ticker-sep">/</span>
              </span>
            ))}
          </div>
        </div>

        {/* 01 / THE FOUR SUITS */}
        <section id="disciplines" className="section section-alt">
          <div className="container reveal">
            <div className="section-intro">
              <div className="label">01 / The Four Suits</div>
              <div>
                <h2 className="heading">
                  Four disciplines. One <span className="serif">unified</span> architecture.
                </h2>
                <p className="lead">
                  Every playing-card suit in the QUARDS system represents a core engineering capability required to ship software that lasts.
                </p>
              </div>
            </div>

            <div className="deck-spread">
              {QUARDS.suits.map((card) => (
                <article
                  key={card.id}
                  className="foil-card"
                  onPointerMove={handleCardMove}
                  onPointerLeave={handleCardLeave}
                >
                  <div className="foil-top">
                    <div className="foil-pip">
                      <span>{card.rank}</span>
                      <SuitIcon suit={card.suit} size={16} />
                    </div>
                    <span className="foil-tag">{card.short}</span>
                  </div>

                  <div className="foil-center" aria-hidden="true">
                    <div className="foil-halo">
                      <SuitIcon suit={card.suit} size={40} />
                    </div>
                  </div>

                  <div>
                    <h3 className="foil-title">{card.label}</h3>
                    <p className="foil-desc">{card.description}</p>
                    <ul className="foil-list">
                      {card.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="foil-bottom">
                    <span>QUARDS // {card.id.toUpperCase()}</span>
                    <span className="foil-inverted" aria-hidden="true">
                      <SuitIcon suit={card.suit} size={14} />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 02 / WORK & LABS */}
        <section id="work" className="section">
          <div className="container reveal">
            <div className="section-intro">
              <div className="label">02 / Products &amp; Labs</div>
              <div>
                <h2 className="heading">
                  Built and <span className="serif">hardened</span> in production.
                </h2>
                <p className="lead">
                  Our flagship email, link, and scam-message defense platform alongside open-source Python security tools verified with automated tests.
                </p>
              </div>
            </div>

            <article className="flagship">
              <div className="browser-frame">
                <div className="browser-bar" aria-hidden="true">
                  <div className="browser-dots"><span /><span /><span /></div>
                  <span>vouch-26h8.onrender.com</span>
                </div>
                <picture style={{ display: 'block', lineHeight: 0 }}>
                  <source srcSet={QUARDS.flagship.previewImage} type="image/webp" />
                  <img
                    src={QUARDS.flagship.previewFallback}
                    alt="Vouch v1.1.0 live inbox triage and zero-login quick check interface"
                    width={1200}
                    height={795}
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                  />
                </picture>
              </div>

              <div>
                <div className="label" style={{ marginBottom: 12 }}>
                  FLAGSHIP PRODUCT · {QUARDS.flagship.year} · {QUARDS.flagship.status}
                </div>
                <h3 style={{ margin: '0 0 14px', fontSize: 'clamp(1.65rem, 2.5vw, 2.2rem)', fontWeight: 500, letterSpacing: '-0.03em' }}>
                  {QUARDS.flagship.name}
                </h3>
                <p style={{ margin: 0, color: 'var(--titanium)', lineHeight: 1.7 }}>
                  {QUARDS.flagship.summary}
                </p>

                <div className="spec-list">
                  {QUARDS.flagship.specs.map((spec) => (
                    <div key={spec.key} className="spec-row">
                      <span className="spec-key">{spec.key}</span>
                      <span className="spec-val">{spec.val}</span>
                    </div>
                  ))}
                </div>

                <a href={QUARDS.flagship.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Open live product
                  <IconArrowUpRight size={15} />
                </a>
              </div>
            </article>

            <div className="oss-head">
              <h3 style={{ margin: 0, fontSize: 15, fontWeight: 500 }}>Open-Source Security Tools</h3>
              <a href={QUARDS.github} target="_blank" rel="noopener noreferrer" className="inline-link">
                All repositories
                <IconArrowUpRight size={14} />
              </a>
            </div>

            <div className="oss-index">
              {QUARDS.openSource.map((item) => (
                <a key={item.name} href={item.url} target="_blank" rel="noopener noreferrer" className="oss-row">
                  <span className="label oss-num">{item.num}</span>
                  <span style={{ fontSize: 16, fontWeight: 500 }}>{item.name}</span>
                  <span className="oss-desc" style={{ fontSize: 14, color: 'var(--titanium)' }}>{item.summary}</span>
                  <span className="oss-meta" style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ash)' }}>{item.meta}</span>
                  <span className="inline-link" style={{ justifyContent: 'flex-end' }}>
                    GitHub
                    <IconArrowUpRight size={14} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 03 / PROCESS */}
        <section id="process" className="section section-alt">
          <div className="container reveal">
            <div className="section-intro">
              <div className="label">03 / Process</div>
              <div>
                <h2 className="heading">
                  How we <span className="serif">engineer</span> every release.
                </h2>
                <p className="lead">
                  Security is treated as an architectural constraint from step one, never an afterthought before launch.
                </p>
              </div>
            </div>

            <div className="process-grid">
              {QUARDS.process.map((item) => (
                <div key={item.step}>
                  <div className="process-step-num">{item.step}</div>
                  <h3 className="process-title">{item.title}</h3>
                  <p className="process-detail">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04 / FOUNDER */}
        <section id="founder" className="section">
          <div className="container reveal">
            <div className="section-intro" style={{ marginBottom: 40 }}>
              <div className="label">04 / Founder</div>
              <div>
                <h2 className="heading">
                  Led by <span className="serif">{QUARDS.founder.name}.</span>
                </h2>
              </div>
            </div>

            <div className="founder-grid">
              <div>
                <div className="label" style={{ marginBottom: 10 }}>
                  {QUARDS.founder.role} · {QUARDS.founder.education}
                </div>
                <p style={{ margin: 0, maxWidth: '64ch', color: 'var(--titanium)', fontSize: 15.5, lineHeight: 1.75 }}>
                  {QUARDS.founder.bio}
                </p>
              </div>

              <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Visit personal portfolio
                <IconArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </section>

        {/* 05 / CONTACT */}
        <section id="contact" className="section section-alt">
          <div className="container">
            <div className="section-intro">
              <div className="label">05 / Engagement</div>
              <div>
                <h2 className="heading">
                  Start a <span className="serif">project</span> with QUARDS.
                </h2>
                <p className="lead">
                  Select the suits your project needs and send a short brief.
                </p>
              </div>
            </div>

            <div className="contact-layout">
              <div>
                <p style={{ margin: 0, color: 'var(--titanium)', lineHeight: 1.7 }}>
                  Whether you need a full-stack web product, a hardened API backend, or an application security review, we respond directly.
                </p>

                <div className="email-row">
                  <span>{QUARDS.email}</span>
                  <button type="button" className="btn btn-ghost" style={{ height: 34, padding: '0 12px' }} onClick={copyEmail}>
                    {copied ? <IconCheck size={13} /> : <IconCopy size={13} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <div style={{ display: 'flex', gap: 24 }}>
                  <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" className="inline-link">
                    Brain Kolawole Portfolio
                    <IconArrowUpRight size={14} />
                  </a>
                  <a href={QUARDS.github} target="_blank" rel="noopener noreferrer" className="inline-link">
                    GitHub
                    <IconArrowUpRight size={14} />
                  </a>
                  <a href={QUARDS.linkedin} target="_blank" rel="noopener noreferrer" className="inline-link">
                    LinkedIn
                    <IconArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                {status === 'success' ? (
                  <div className="form-feedback" role="status">
                    <strong style={{ display: 'block', marginBottom: 6 }}>
                      Brief received — thank you, {form.name}.
                    </strong>
                    <p style={{ margin: '0 0 16px', color: 'var(--titanium)' }}>
                      Sent directly to {QUARDS.email}. We&apos;ll follow up shortly.
                    </p>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => {
                        setStatus('idle');
                        setErrorMsg('');
                        setForm({ name: '', email: '', message: '', website: '' });
                      }}
                    >
                      Send another brief
                    </button>
                  </div>
                ) : (
                  <div className="form-grid">
                    {/* Hidden honeypot input to catch automated spam bots without affecting real users */}
                    <input
                      type="text"
                      name="_honey"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
                      value={form.website}
                      onChange={(e) => setForm({ ...form, website: e.target.value })}
                    />

                    <fieldset className="field field-group">
                      <legend>Disciplines needed</legend>
                      <div className="suit-selector">
                        {QUARDS.suits.map((suit) => {
                          const isSelected = selectedSuits.includes(suit.id);
                          return (
                            <button
                              key={suit.id}
                              type="button"
                              className={`suit-toggle ${isSelected ? 'selected' : ''}`}
                              aria-pressed={isSelected}
                              onClick={() => toggleSuit(suit.id)}
                            >
                              <SuitIcon suit={suit.suit} size={14} />
                              <span>{suit.short}</span>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="form-row-2">
                      <div className="field">
                        <label htmlFor="q-name">Name</label>
                        <input
                          id="q-name"
                          type="text"
                          required
                          disabled={status === 'sending'}
                          placeholder="Your name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="q-email">Email</label>
                        <input
                          id="q-email"
                          type="email"
                          required
                          disabled={status === 'sending'}
                          placeholder="you@company.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="field">
                      <label htmlFor="q-msg">Project brief</label>
                      <textarea
                        id="q-msg"
                        required
                        disabled={status === 'sending'}
                        placeholder="Tell us what you are building, timeline, or security goals..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                      />
                    </div>

                    {errorMsg && <div className="form-feedback" role="alert">{errorMsg}</div>}

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                      <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                        {status === 'sending' ? 'Sending...' : 'Send project brief'}
                        <IconSend size={14} />
                      </button>
                      {status === 'error' && (
                        <a href={buildMailtoHref()} className="btn btn-ghost">
                          <IconMail size={14} />
                          Open in email app
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <QuardsMark size={22} />
            <span>© {new Date().getFullYear()} QUARDS · Building scalable and secure systems.</span>
          </div>
          <div style={{ display: 'flex', gap: 22 }}>
            <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" className="inline-link">Brain Kolawole ↗</a>
            <a href="#top" className="inline-link">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
