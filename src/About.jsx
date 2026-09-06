import { useEffect, useRef, useState } from 'react';
import AOS from 'aos';
import { Award, ArrowUpRight, Briefcase, GraduationCap } from 'lucide-react';
import { internships, education, certifications, profile } from './portfolioData';

const TIMELINE = [
  ...internships.map((item) => ({ ...item, kind: 'internship' })),
  ...certifications.map((item) => ({ ...item, kind: 'certification' })),
  { ...education, kind: 'education' },
].sort((a, b) => b.sortKey.localeCompare(a.sortKey));

const KIND_META = {
  internship: { label: 'Internship', icon: Briefcase },
  education: { label: 'Education', icon: GraduationCap },
  certification: { label: 'Certification', icon: Award },
};

export default function About() {
  const heroRef = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 30 });

  // AOS is initialized once in Nav.jsx on first load — refresh here so it
  // re-scans this page's data-aos elements when arriving via client-side routing.
  useEffect(() => {
    AOS.refresh();
  }, []);

  const handleMouseMove = (e) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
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
          mask-image: radial-gradient(ellipse 65% 55% at 25% 15%, black 40%, transparent 90%);
          pointer-events: none;
        }
        .hero-spotlight {
          position: absolute;
          inset: 0;
          pointer-events: none;
          transition: background 0.15s ease-out;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-blob { animation: none; }
          .hero-line { animation: none; opacity: 1; }
        }
      `}</style>

      {/* ---------- Atmosphere wrapper — same treatment as the Home hero ---------- */}
      <div
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="relative overflow-hidden px-6 pt-20 pb-8 md:pt-28"
      >
        <div className="hero-grid" />
        <div className="hero-blob w-72 h-72 bg-amber-400 -top-16 -left-16" />
        <div className="hero-blob w-80 h-80 bg-teal-400 top-20 -right-24" style={{ animationDelay: '2.5s' }} />
        <div
          className="hero-spotlight hidden md:block"
          style={{
            background: `radial-gradient(480px circle at ${spot.x}% ${spot.y}%, rgba(242,169,59,0.05), transparent 70%)`,
          }}
        />

        <div className="relative max-w-4xl mx-auto grid md:grid-cols-[1fr_auto] gap-12 md:gap-14 items-center">
          <div>
            <p
              className="hero-line font-mono text-xs tracking-widest text-amber-400 uppercase mb-2"
              style={{ animationDelay: '0s' }}
            >
              About
            </p>
            <h1
              className="hero-line font-display text-3xl md:text-4xl font-semibold mb-8"
              style={{ animationDelay: '0.1s' }}
            >
              A bit more background
            </h1>

            <p
              className="hero-line text-paper/65 leading-relaxed mb-4"
              style={{ animationDelay: '0.2s' }}
            >
              I'm {profile.name}, a Computer Science Engineering graduate (B.Tech, Christ College of
              Engineering and Technology, Puducherry) currently working as a Software Developer Intern
              at P9 Technologies, with hands-on experience across React, Angular, Java, .NET, RESTful
              API design, responsive interfaces, and AI-assisted development.
            </p>
            <p
              className="hero-line text-paper/65 leading-relaxed"
              style={{ animationDelay: '0.3s' }}
            >
              Before that, I interned at Femtosoft Technologies building Spring Boot backends and
              at LittleTake building React front ends. I like experimenting with tools like Claude Code,
              building small agentic systems, and turning ideas into working full-stack apps.
            </p>
          </div>

          {/* Companion card to the "whoami.sh" identity card on Home and the
              "message.send()" window on Contact — same code-editor motif,
              this time reading like a quick-facts file. */}
          <div
            className="hero-line justify-self-center md:justify-self-end"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="w-64 md:w-72 rotate-2 rounded-xl overflow-hidden shadow-2xl shadow-black/20 ring-1 ring-black/5">
              <div className="flex items-center gap-1.5 px-4 py-2.5 bg-paper border-b border-ink/10">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#D9736A' }} />
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#E3B04B' }} />
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#6FA37A' }} />
                <span className="ml-auto font-mono text-[10px] text-ink/35">about.json</span>
              </div>
              <div className="bg-paper px-5 py-6 font-mono text-[11px] leading-6">
                <p className="text-ink/40">{'{'}</p>
                <p className="pl-4">
                  <span className="text-gold">"role"</span>
                  <span className="text-ink/40">: </span>
                  <span className="text-forest">"{profile.role}"</span>
                  <span className="text-ink/40">,</span>
                </p>
                <p className="pl-4">
                  <span className="text-gold">"location"</span>
                  <span className="text-ink/40">: </span>
                  <span className="text-forest">"{profile.location}"</span>
                  <span className="text-ink/40">,</span>
                </p>
                <p className="pl-4">
                  <span className="text-gold">"education"</span>
                  <span className="text-ink/40">: </span>
                  <span className="text-forest">"B.Tech CSE, '26"</span>
                  <span className="text-ink/40">,</span>
                </p>
                <p className="pl-4">
                  <span className="text-gold">"focus"</span>
                  <span className="text-ink/40">: [</span>
                </p>
                <p className="pl-8">
                  <span className="text-forest">"Full-stack"</span>
                  <span className="text-ink/40">, </span>
                  <span className="text-forest">"AI"</span>
                </p>
                <p className="pl-4 text-ink/40">],</p>
                <p className="pl-4">
                  <span className="text-gold">"status"</span>
                  <span className="text-ink/40">: </span>
                  <span className="text-forest">"open to work"</span>
                </p>
                <p className="text-ink/40">{'}'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 pb-20 md:pb-28">
        <h2 className="font-display text-xl font-semibold mb-8" data-aos="fade-up">Journey</h2>

        <div className="relative pl-9">
          {/* Connecting line */}
          <div className="absolute left-[7px] top-6 bottom-6 w-px bg-muted" aria-hidden="true" />

          <div className="space-y-5">
            {TIMELINE.map((item, i) => {
              const meta = KIND_META[item.kind];
              const Icon = meta.icon;
              const title = item.role ?? item.name ?? item.degree;
              const org = item.org ?? item.school ?? null;
              const period = item.period ?? item.date;
              const description = item.summary ?? item.detail ?? null;

              return (
                <div key={`${item.kind}-${title}`} className="relative" data-aos="fade-up" data-aos-delay={i * 70}>
                  <span className="absolute -left-9 top-6 w-3.5 h-3.5 rounded-full bg-gold ring-4 ring-ink" />

                  <div className="rounded-xl border border-paper/10 bg-white/[0.02] p-5 hover:border-amber-400/30 hover:-translate-y-0.5 transition-all duration-200">
                    <div className="flex items-center gap-1.5 mb-1.5 font-mono text-[10px] tracking-widest uppercase text-gold">
                      <Icon size={12} /> {meta.label}
                    </div>

                    <div className="flex items-baseline justify-between flex-wrap gap-2 mb-1">
                      <h3 className="font-display font-semibold text-paper">{title}</h3>
                      <span className="font-mono text-xs text-paper/40">{period}</span>
                    </div>

                    {org && <p className="text-gold text-sm font-medium mb-2">{org}</p>}
                    {description && <p className="text-paper/60 text-sm leading-relaxed mb-2">{description}</p>}

                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-paper/70 hover:text-amber-300 hover:gap-1.5 transition-all duration-200"
                      >
                        View project <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
