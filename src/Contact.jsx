import { useRef, useState } from 'react';
import { Mail, Phone, Github, Linkedin, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { profile } from './portfolioData';

// ---- Formspree endpoint ----
// 1. Go to https://formspree.io, sign up free, create a new form.
// 2. Copy the endpoint it gives you (looks like https://formspree.io/f/xxxxxxxx)
// 3. Paste it below. That's the only setup needed — messages land in your
//    Formspree inbox and get forwarded to your email automatically.
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xbdvzlzd';

const LINKEDIN_URL = 'https://www.linkedin.com/in/anbu-nagarathinam30/';

// Contact tiles on the left — same data that used to power the plain inline
// link row, just presented as small cards so each one carries visual weight.
const CONTACT_LINKS = (phone) => [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${phone}` },
  { icon: Github, label: 'GitHub', value: '@Anbu302004', href: profile.github, external: true },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'anbu-nagarathinam30',
    href: profile.linkedin || LINKEDIN_URL,
    external: true,
  },
];

export default function Contact() {
  const form = useRef(null);
  const heroRef = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 40 });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const phone = profile.phone.replace(/\s/g, '');
  const contactLinks = CONTACT_LINKS(phone);

  // Cursor-tracked glow, same treatment as the Home/About hero.
  const handleMouseMove = (e) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.current) return;

    setStatus('sending');

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form.current),
      });

      if (res.ok) {
        setStatus('success');
        form.current.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="bg-ink text-paper min-h-screen">
      <style>{`
        @keyframes drift {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -20px) scale(1.05); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes statusFadeIn {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseDot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.85); }
        }
        .hero-blob {
          position: absolute;
          border-radius: 9999px;
          filter: blur(90px);
          opacity: 0.14;
          pointer-events: none;
          animation: drift 12s ease-in-out infinite;
        }
        .hero-line {
          opacity: 0;
          animation: fadeInUp 0.7s ease-out forwards;
        }
        .hero-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(var(--grid-line) 1px, transparent 1px),
            linear-gradient(90deg, var(--grid-line) 1px, transparent 1px);
          background-size: 42px 42px;
          mask-image: radial-gradient(ellipse 65% 60% at 25% 20%, black 40%, transparent 90%);
          pointer-events: none;
        }
        .hero-spotlight {
          position: absolute;
          inset: 0;
          pointer-events: none;
          transition: background 0.15s ease-out;
        }
        .status-dot {
          animation: pulseDot 2s ease-in-out infinite;
        }
        .status-line {
          animation: statusFadeIn 0.35s ease-out forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-blob, .status-dot { animation: none; }
          .hero-line { animation: none; opacity: 1; }
        }
      `}</style>

      <div
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="relative overflow-hidden px-6 pt-20 pb-20 md:pt-28 md:pb-28"
      >
        <div className="hero-grid" />
        <div className="hero-blob w-72 h-72 bg-amber-400 -top-10 -left-10" />
        <div className="hero-blob w-96 h-96 bg-teal-400 top-1/3 -right-20" style={{ animationDelay: '3s' }} />
        <div
          className="hero-spotlight hidden md:block"
          style={{
            background: `radial-gradient(480px circle at ${spot.x}% ${spot.y}%, rgba(242,169,59,0.07), transparent 70%)`,
          }}
        />

        <div className="relative max-w-5xl mx-auto grid md:grid-cols-2 gap-14 md:gap-16 items-start">
          {/* ---------- Left: intro + contact tiles ---------- */}
          <div>
            <div className="hero-line flex items-center gap-3 mb-6 flex-wrap" style={{ animationDelay: '0s' }}>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-emerald-400/30 bg-emerald-400/10">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 status-dot" />
                <span className="font-mono text-[11px] tracking-wide text-emerald-300">Open to work</span>
              </span>
              <p className="font-mono text-xs tracking-widest text-amber-400 uppercase">Contact</p>
            </div>

            <h1
              className="hero-line font-display text-3xl md:text-5xl font-semibold leading-[1.1] mb-5"
              style={{ animationDelay: '0.1s' }}
            >
              Let's build something worth shipping.
            </h1>
            <p
              className="hero-line text-paper/65 leading-relaxed mb-10 max-w-md"
              style={{ animationDelay: '0.2s' }}
            >
              Open to internships, full-time roles, and interesting side projects. Send a message
              or reach out directly — I usually reply within a day or two.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {contactLinks.map((link, i) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="hero-line group flex items-start gap-3 rounded-xl border border-paper/10 bg-white/[0.02] p-4 hover:border-amber-400/40 hover:-translate-y-0.5 transition-all duration-200"
                    style={{ animationDelay: `${0.3 + i * 0.07}s` }}
                  >
                    <span className="shrink-0 w-9 h-9 rounded-lg bg-amber-400/10 text-amber-400 flex items-center justify-center group-hover:bg-amber-400/20 transition-colors">
                      <Icon size={16} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] tracking-widest uppercase text-paper/40">
                        {link.label}
                      </span>
                      <span className="block text-sm text-paper/80 truncate">{link.value}</span>
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* ---------- Right: form, framed like a small code-editor window
               to echo the "whoami.sh" identity card on the Home hero ---------- */}
          <div className="hero-line" style={{ animationDelay: '0.32s' }}>
            <div className="rounded-2xl overflow-hidden border border-paper/10 shadow-2xl shadow-black/10">
              <div className="flex items-center gap-1.5 px-4 py-2.5 bg-paper/[0.04] border-b border-paper/10">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-teal-400/70" />
                <span className="ml-auto font-mono text-[10px] text-paper/35">message.send()</span>
              </div>

              <form ref={form} onSubmit={handleSubmit} className="bg-white/[0.02] p-8 space-y-6">
                <div>
                  <label className="block text-xs font-mono tracking-widest uppercase text-white/50 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    disabled={status === 'sending'}
                    className="w-full px-4 py-3 bg-ink border border-white/12 rounded-lg text-sm focus:border-amber-400 focus:outline-none transition-colors disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono tracking-widest uppercase text-white/50 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="your.email@example.com"
                    disabled={status === 'sending'}
                    className="w-full px-4 py-3 bg-ink border border-white/12 rounded-lg text-sm focus:border-amber-400 focus:outline-none transition-colors disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono tracking-widest uppercase text-white/50 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    placeholder="What are you building?"
                    disabled={status === 'sending'}
                    className="w-full px-4 py-3 bg-ink border border-white/12 rounded-lg text-sm focus:border-amber-400 focus:outline-none resize-none transition-colors disabled:opacity-50"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full px-6 py-3 rounded-lg bg-amber-400 text-ink font-semibold text-sm hover:bg-amber-300 hover:scale-[1.02] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Sending...
                    </>
                  ) : (
                    'Send message'
                  )}
                </button>

                {status === 'success' && (
                  <p className="status-line flex items-center gap-2 text-sm text-emerald-400">
                    <CheckCircle2 size={16} /> Thanks — your message is in. I'll get back to you soon.
                  </p>
                )}
                {status === 'error' && (
                  <p className="status-line flex items-center gap-2 text-sm text-red-400">
                    <AlertCircle size={16} /> Something went wrong — try emailing me directly at {profile.email}.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
