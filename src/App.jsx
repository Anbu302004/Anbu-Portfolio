import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  profile, theme as defaultTheme, HOME_COUNT, stats, projects, skills, process, experience, education, certifications, faqs,
} from './data';
import './App.css';

gsap.registerPlugin(ScrollTrigger);
gsap.config({ nullTargetWarn: false });

const Arrow = ({ dir = 'right' }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"
    style={{ transform: dir === 'down' ? 'rotate(90deg)' : dir === 'up' ? 'rotate(-90deg)' : dir === 'ne' ? 'rotate(-45deg)' : 'none' }}>
    <path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* Splits text into word spans for scroll-fill animation. parts: [{ t, hl }] */
const Words = ({ parts }) => parts.flatMap((p, pi) =>
  p.t.split(' ').filter(Boolean).map((w, wi) => <span key={`${pi}-${wi}`} className={`w${p.hl ? ' hl' : ''}${p.dim ? ' dim' : ''}`}>{w} </span>));

/* Section title with a masked slide-up reveal */
const Title = ({ children, sup }) => (
  <h2 className="sec-title"><span className="mask"><span className="mask-in">{children}{sup && <sup>{sup}</sup>}</span></span></h2>
);

/* ---------- Loader ---------- */
function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-in">
        <span className="loader-name">{profile.first.toUpperCase()}</span>
        <span className="mono loader-count"><span className="lc-num">0</span>%</span>
      </div>
    </div>
  );
}

/* ---------- Cursor ---------- */
function Cursor() {
  return <div className="cursor" aria-hidden="true"><span className="cursor-label" /></div>;
}

/* ---------- Header ---------- */
function Header({ base = '' }) {
  const [open, setOpen] = useState(false);
  const links = [['Work', base ? '/work' : '#work'], ['Skills', `${base}#skills`], ['About', `${base}#about`], ['Résumé', `${base}#resume`]];
  return (
    <header className="hd">
      <a href={base ? '/' : '#top'} className="hd-logo" aria-label={base ? 'Home' : 'Back to top'}>
        <img src="/img/avatar.webp" alt="" width="40" height="40" />
        <span>{profile.first}</span>
      </a>
      <nav className={`dock ${open ? 'is-open' : ''}`} aria-label="Main">
        {links.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
        <a href={`mailto:${profile.email}`} className="dock-cta magnetic">Say hello <span className="dot-ico"><Arrow /></span></a>
      </nav>
      <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? 'Close' : 'Menu'}</button>
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-stage">
        <div className="hero-glow" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />
        <span className="mono tag-open" aria-hidden="true">&lt;h1&gt;</span>
        <h1 className="hero-name" aria-label={profile.name}>
          {profile.first.toUpperCase().split('').map((c, i) => <span key={i} className="hn-char">{c}</span>)}
        </h1>
        <span className="mono tag-close" aria-hidden="true">&lt;/h1&gt;</span>
        <img className="hero-portrait" src="/img/anbu-cutout.webp" alt="Illustrated portrait of Anbu Nagarathinam" />
        <div className="hero-foot">
          <p className="mono eyebrow light"><span className="rule" /><span className="typed">Software engineer &amp; AI developer</span></p>
          <div className="hero-btns">
            <a href="#work" className="btn btn-light magnetic" data-cursor="Scroll">View my work <span className="dot-ico"><Arrow /></span></a>
            <a href={`mailto:${profile.email}`} className="link-u light">Get in touch</a>
          </div>
        </div>
        <div className="scroll-hint mono" aria-hidden="true"><span />Scroll</div>
      </div>

      <aside className="hero-panel">
        <nav className="panel-nav" aria-label="Sections">
          <a href="#work">Work</a><a href="#skills">Skills</a><a href="#about">About</a><a href="#resume">Résumé</a>
        </nav>
        <p className="hero-intro">
          Hi, I'm <em>Anbu</em>. I build <em>backends that hold up</em> and interfaces that feel <em>considered</em> — with AI wired in where it actually helps.
        </p>
        <ul className="hero-points mono">
          <li>Full stack · React, Angular, Node, .NET, Spring</li>
          <li>LLM apps · Claude, OpenAI, Gemini, Groq, MCP</li>
          <li>Based in {profile.location}</li>
        </ul>
        <div className="panel-bottom">
          <p className="mono eyebrow">Résumé</p>
          <div className="cv-card">
            <strong>{profile.name}</strong>
            <span>{profile.current}</span>
            <a href={profile.cv} target="_blank" rel="noreferrer" className="btn btn-dark magnetic">Download CV <span className="dot-ico"><Arrow dir="down" /></span></a>
          </div>
          <p className="mono avail"><span className="pulse" />{profile.status}</p>
        </div>
      </aside>
    </section>
  );
}

/* ---------- Marquee ---------- */
function Marquee() {
  const words = ['Claude API', 'Angular', 'Node.js', '.NET', 'MCP', 'React', 'SQL Server', 'Spring Boot', 'Playwright', 'OpenAI', 'MySQL', 'Groq'];
  const row = [...words, ...words];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="mq-track">{row.map((w, i) => <span key={i}>{w}<i>✦</i></span>)}</div>
    </div>
  );
}

/* ---------- Meet (collage headline) + intro ---------- */
const collage = [
  { src: '/img/kelsan.webp', cls: 'c1', speed: -.35 },
  { src: '/img/smartmail.webp', cls: 'c2', speed: -.18 },
  { src: '/img/talk2db.webp', cls: 'c3', speed: -.55 },
  { src: '/img/coke.webp', cls: 'c4', speed: -.25 },
  { src: '/img/library.webp', cls: 'c5', speed: -.45 },
  { src: '/img/kelsan-old.webp', cls: 'c6', speed: -.3 },
  { src: '/img/resume.webp', cls: 'c7', speed: -.6 },
  { src: '/img/movies.webp', cls: 'c8', speed: -.4 },
  { src: '/img/auth.webp', cls: 'c9', speed: -.22 },
  { src: '/img/talent.webp', cls: 'c10', speed: -.5 },
];

function Meet() {
  const watch = ['Angular', 'React', 'Node.js', '.NET', 'SQL Server', 'MySQL', 'Spring Boot', 'Playwright'];
  const counts = watch.map(t => [t, projects.filter(p => p.tags.some(tag => tag === t || tag.startsWith(t))).length]).filter(([, n]) => n > 0);
  const llm = projects.filter(p => p.tags.some(t => /OpenAI|Groq|LLaMA|Claude|AI chat/.test(t))).length;
  return (
    <section className="meet">
      <div className="meet-stage">
        {collage.map((c, i) => <figure key={c.cls} className={`cl ${c.cls}`} data-speed={c.speed} style={{ '--d': i }} aria-hidden="true"><img src={c.src} alt="" loading="lazy" /></figure>)}
        <h2 className="meet-h fill wrap">
          <Words parts={[{ t: 'Most people meet a business through its software.' }, { t: 'I build the part they meet — and the part they never see.', dim: true }]} />
        </h2>
      </div>
      <div className="chips wrap">
        <span className="chip chip-hot"><i className="chip-dot" />LLM apps <em>{llm} projects</em></span>
        {counts.map(([t, n]) => <span className="chip" key={t}><i className="chip-dot" />{t} <em>{n} {n === 1 ? 'project' : 'projects'}</em></span>)}
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="intro wrap">
      <div className="stats">
        <div><strong data-count={projects.length}>{projects.length}</strong><span>Projects shipped</span></div>
        {stats.map(s => <div key={s.label}><strong data-count={s.value}>{s.value}</strong><span>{s.label}</span></div>)}
      </div>
      <div className="three">
        <div><p className="mono eyebrow">What I build</p><p>Full-stack web apps, REST APIs and AI features — chat over databases, B2B ordering platforms, agents that act on email.</p></div>
        <div><p className="mono eyebrow">How I work</p><p>Data model and API contract first, small working slices, automated tests before anything ships.</p></div>
        <div><p className="mono eyebrow">Where I'm headed</p><p>Generative AI engineering — agentic workflows, MCP servers and LLM products people use every day.</p></div>
      </div>
    </section>
  );
}

/* ---------- Project visual ---------- */
function Compare({ v }) {
  const box = useRef(null);
  const [pos, setPos] = useState(50);
  const drag = useRef(false);
  const set = x => { const r = box.current.getBoundingClientRect(); setPos(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100))); };
  useEffect(() => {
    const up = () => { drag.current = false; };
    const mv = e => { if (drag.current) set(e.touches ? e.touches[0].clientX : e.clientX); };
    window.addEventListener('pointerup', up); window.addEventListener('pointermove', mv);
    return () => { window.removeEventListener('pointerup', up); window.removeEventListener('pointermove', mv); };
  }, []);
  return (
    <div className="vis vis-compare" ref={box}
      onPointerDown={e => { drag.current = true; set(e.clientX); }}
      style={{ '--pos': `${pos}%` }}>
      <img src={v.after.src} alt={v.after.alt} className="cmp-img cmp-after" loading="lazy" draggable="false" />
      <div className="cmp-before"><img src={v.before.src} alt={v.before.alt} className="cmp-img" loading="lazy" draggable="false" /></div>
      <span className="cmp-tag mono l">{v.before.label}</span>
      <span className="cmp-tag mono r">{v.after.label}</span>
      <div className="cmp-handle" aria-hidden="true"><span>‹ ›</span></div>
      <input className="cmp-range" type="range" min="0" max="100" value={Math.round(pos)} onChange={e => setPos(+e.target.value)} aria-label="Compare old site and rebuild" />
    </div>
  );
}

function Visual({ v }) {
  if (v.type === 'compare') return <Compare v={v} />;
  if (v.type === 'duo') {
    return (
      <div className="vis vis-duo">
        <img className="duo-main" src={v.main.src} alt={v.main.alt} loading="lazy" />
        <img className="duo-float" src={v.float.src} alt={v.float.alt} loading="lazy" />
        <span className="cmp-tag mono r">Live product</span>
      </div>
    );
  }
  if (v.type === 'shotterm') {
    return (
      <div className="vis vis-shot">
        <span className="cmp-tag mono l">{v.label}</span>
        <img className="shot-img" src={v.src} alt={v.alt} loading="lazy" />
        <div className="shot-term">
          <div className="win-bar"><i /><i /><i /><span className="mono">playwright</span></div>
          <pre className="mono">{v.lines.filter(Boolean).map((l, i) => (
            <span key={i} className={`ln ${l.trim().startsWith('✓') ? 'ok' : l.startsWith('$') ? 'cmd' : ''}`}>{l}{'\n'}</span>
          ))}</pre>
        </div>
      </div>
    );
  }
  if (v.type === 'image') return <div className="vis vis-img"><img src={v.src} alt={v.alt} loading="lazy" /></div>;
  if (v.type === 'chat') {
    return (
      <div className="vis vis-chat">
        <div className="win-bar"><i /><i /><i /><span className="mono">talk2db — chat</span></div>
        <div className="chat-body">
          {v.lines.map((l, i) => (
            <div key={i} className={`msg msg-${l.who}`}>
              {l.who === 'sql' ? <pre className="mono">{l.text}</pre> : <p>{l.text}</p>}
            </div>
          ))}
          <div className="msg msg-ai bars" aria-hidden="true">
            {[92, 74, 61, 48, 33].map((w, i) => <span key={i} style={{ '--w': `${w}%` }} />)}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={`vis vis-term ${v.type === 'terminal' ? 'is-term' : ''}`}>
      <div className="win-bar"><i /><i /><i /><span className="mono">{v.type === 'terminal' ? 'terminal' : 'editor'}</span></div>
      <pre className="mono">{v.lines.map((l, i) => (
        <span key={i} className={`ln ${l.trim().startsWith('✓') ? 'ok' : l.startsWith('$') ? 'cmd' : l.trim().startsWith('//') ? 'cmt' : ''}`}>{l || ' '}{'\n'}</span>
      ))}</pre>
    </div>
  );
}

/* ---------- Work ---------- */
const lightboxImages = v => {
  if (v.type === 'compare') return [v.before, v.after];
  if (v.type === 'duo') return [v.main, v.float];
  return [{ src: v.src, alt: v.alt }];
};

const previewSrc = v => (v.type === 'duo' ? v.main.src : v.type === 'compare' ? v.after.src : v.src);

const pad = n => String(n).padStart(2, '0');

/* Home: pinned side-scroll gallery of the top projects + "View all" card */
function WorkScroll({ onProject }) {
  const items = projects.slice(0, HOME_COUNT);
  return (
    <section className="hs" id="work">
      <div className="hs-pin">
        <div className="wrap hs-head">
          <Title sup={`(${projects.length})`}>Selected work</Title>
          <div className="hs-meta">
            <span className="mono hs-count"><b className="hs-cur">01</b> / {pad(items.length + 1)}</span>
            <a className="btn btn-dark sm magnetic" href="/work">View all projects <span className="dot-ico"><Arrow /></span></a>
          </div>
        </div>
        <div className="hs-viewport">
          <div className="hs-track">
            {items.map((p, i) => (
              <button className="hs-card" key={p.name} onClick={() => onProject(i)} data-cursor="Open">
                <span className="hs-img"><span className="hs-frame"><img src={previewSrc(p.visual)} alt={`${p.name} screenshot`} loading="lazy" /></span></span>
                <span className="hs-info">
                  <span className="hs-left">
                    <span className="mono hs-n">{pad(i + 1)} · {p.cat} · {p.year}</span>
                    <span className="hs-name">{p.name}{p.featured && <em className="wl-badge mono">Live product</em>}</span>
                    <span className="hs-kind">{p.kind}</span>
                    <span className="tags hs-tags">{p.tags.slice(0, 4).map(t => <span key={t}>{t}</span>)}</span>
                  </span>
                  <span className="hs-right">
                    <span className="hs-stat"><strong>{p.stat.value}</strong><span className="mono">{p.stat.label}</span></span>
                    <span className="hs-go" aria-hidden="true"><Arrow /></span>
                  </span>
                </span>
              </button>
            ))}
            <a className="hs-card hs-more" href="/work" data-cursor="All">
              <span className="hs-more-thumbs" aria-hidden="true">
                {projects.slice(HOME_COUNT).map(p => <img key={p.name} src={previewSrc(p.visual)} alt="" loading="lazy" />)}
              </span>
              <span className="hs-more-text">
                <span className="mono">+{projects.length - HOME_COUNT} more projects</span>
                <span className="hs-more-h">View all {projects.length} projects</span>
                <span className="hs-more-go"><Arrow /></span>
              </span>
            </a>
          </div>
        </div>
        <div className="wrap hs-bar" aria-hidden="true"><span className="hs-fill" /></div>
      </div>
    </section>
  );
}

/* /work page: every project, with category filters */
function WorkPage({ onProject }) {
  const cats = ['All', ...new Set(projects.map(p => p.cat))];
  const [cat, setCat] = useState('All');
  const shown = projects.map((p, i) => ({ p, i })).filter(({ p }) => cat === 'All' || p.cat === cat);
  return (
    <section className="wp wrap" id="top">
      <a href="/" className="wp-back mono">← Back to home</a>
      <div className="sec-head wp-head">
        <h1 className="sec-title wp-title">All work <sup>({projects.length})</sup></h1>
        <p className="sec-side">Live products, client work at P9 Technologies and personal projects. Click any project for details, screenshots and links.</p>
      </div>
      <div className="wp-filters" role="group" aria-label="Filter projects">
        {cats.map(c => {
          const n = c === 'All' ? projects.length : projects.filter(p => p.cat === c).length;
          return <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)} aria-pressed={c === cat}>{c} <sup>{n}</sup></button>;
        })}
      </div>
      <div className="wp-grid">
        {shown.map(({ p, i }) => (
          <button className="wp-card" key={p.name} onClick={() => onProject(i)} data-cursor="Open">
            <span className="wp-img"><img src={previewSrc(p.visual)} alt={`${p.name} screenshot`} loading="lazy" /></span>
            <span className="wp-info">
              <span className="mono wp-n">{pad(i + 1)} · {p.cat} · {p.year}</span>
              <span className="wp-name">{p.name}{p.featured && <em className="wl-badge mono">Live product</em>}</span>
              <span className="wp-kind">{p.kind}</span>
              <span className="tags">{p.tags.slice(0, 4).map(t => <span key={t}>{t}</span>)}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

/* Project details panel (opens from the Work list) */
function ProjectPanel({ index, onClose, onOpen, onStep }) {
  const p = index == null ? null : projects[index];
  useEffect(() => {
    if (!p) return;
    window.__lenis?.stop();
    const key = e => {
      if (document.querySelector('.lb')) return; // lightbox handles its own keys
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('keydown', key); window.__lenis?.start(); };
  }, [p, onClose, onStep]);
  if (!p) return null;
  const open = () => onOpen({ title: p.name, images: lightboxImages(p.visual) });
  return (
    <div className="pp" role="dialog" aria-modal="true" aria-label={p.name} onClick={onClose} data-lenis-prevent>
      <article className="pp-card" key={p.name} onClick={e => e.stopPropagation()}>
        <div className="pp-text">
          <div className="wkc-top mono"><span>{String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span><span>{p.featured ? 'Featured product' : p.year}</span></div>
          <h3>{p.name}</h3>
          <p className="mono wkc-kind">{p.kind}</p>
          <p className="pp-blurb">{p.blurb}</p>
          <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
          <div className="wkc-foot">
            <div className="wkc-stat"><strong>{p.stat.value}</strong><span className="mono">{p.stat.label}</span></div>
            {p.link
              ? <a className="btn btn-dark sm" href={p.link.href} target="_blank" rel="noreferrer">{p.link.label} <span className="dot-ico"><Arrow dir="ne" /></span></a>
              : <button className="btn btn-dark sm" onClick={open}>View screens <span className="dot-ico"><Arrow /></span></button>}
          </div>
          <div className="pp-steps mono">
            <button onClick={() => onStep(-1)} aria-label="Previous project">← Prev</button>
            <button onClick={() => onStep(1)} aria-label="Next project">Next →</button>
          </div>
        </div>
        {p.visual.type === 'compare'
          ? <div className="wkc-vis pp-vis" data-cursor="Drag"><Visual v={p.visual} /><button className="vis-expand mono" onClick={open}>⤢ View full size</button></div>
          : <button className="wkc-vis pp-vis" data-cursor="View" onClick={open} aria-label={`View ${p.name} screenshots full size`}><Visual v={p.visual} /></button>}
        <button className="pp-close" onClick={onClose} aria-label="Close">✕</button>
      </article>
    </div>
  );
}

/* ---------- Lightbox ---------- */
function Lightbox({ data, onClose }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    setI(0);
    if (!data) return;
    window.__lenis?.stop();
    const key = e => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setI(n => Math.min(n + 1, data.images.length - 1));
      if (e.key === 'ArrowLeft') setI(n => Math.max(n - 1, 0));
    };
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('keydown', key); if (!document.querySelector('.pp')) window.__lenis?.start(); };
  }, [data, onClose]);
  if (!data) return null;
  const img = data.images[i];
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={data.title} onClick={onClose} data-lenis-prevent>
      <div className="lb-top" onClick={e => e.stopPropagation()}>
        <span className="lb-title">{data.title}{img.label ? <em className="mono"> · {img.label}</em> : null}</span>
        <button className="lb-close" onClick={onClose} aria-label="Close">✕</button>
      </div>
      <img className="lb-img" src={img.src} alt={img.alt} onClick={e => e.stopPropagation()} />
      {data.images.length > 1 && (
        <div className="lb-nav" onClick={e => e.stopPropagation()}>
          {data.images.map((m, n) => <button key={n} className={n === i ? 'on' : ''} onClick={() => setI(n)}>{m.label || `Screen ${n + 1}`}</button>)}
        </div>
      )}
    </div>
  );
}

/* ---------- Skills ---------- */
function Skills() {
  return (
    <section className="skills wrap" id="skills">
      <div className="sec-head">
        <Title>{skills.length} things I do well</Title>
        <p className="sec-side">The toolkit behind every project above.</p>
      </div>
      <div className="sk-grid">
        {skills.map((s, i) => (
          <div className="sk tilt" key={s.title}>
            <span className="mono sk-n">{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <div className="tags">{s.items.map(t => <span key={t}>{t}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Process ---------- */
function Process() {
  return (
    <section className="proc wrap">
      <div className="sec-head">
        <Title>From idea to shipped, in four steps</Title>
        <p className="sec-side">The same loop on every project, big or small.</p>
      </div>
      <ol className="proc-list">
        <span className="proc-line" aria-hidden="true" />
        {process.map(s => (
          <li key={s.n}>
            <div className="proc-top"><span className="proc-n">{s.n}</span><span className="mono">{s.when}</span></div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- About ---------- */
function About() {
  return (
    <section className="about wrap" id="about">
      <div className="about-text">
        <p className="mono eyebrow">About</p>
        <h2 className="fill"><Words parts={[{ t: "I'm Anbu. I care about the part of the system" }, { t: 'nobody sees until it breaks.', hl: true }]} /></h2>
        <p className="rv">I'm a software engineer from Puducherry who finished a B.Tech in Computer Science in 2026 and went straight into shipping real products. At P9 Technologies I build Talk2DB, which lets people ask their SQL databases questions in plain English, and I'm rebuilding the Kelsan B2B ordering portal from scratch.</p>
        <p className="rv">I like the unglamorous parts — clean schemas, predictable APIs, tests that catch the bug before a customer does. Lately most of my time goes into LLMs: multi-provider integrations, agent loops and MCP servers.</p>
        <div className="about-links rv">
          <a className="btn btn-dark magnetic" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <span className="dot-ico"><Arrow dir="ne" /></span></a>
          <a className="link-u" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
      <figure className="about-img">
        <img src="/img/anbu-full.webp" alt="Illustrated portrait of Anbu standing in front of a stone wall" loading="lazy" />
      </figure>
    </section>
  );
}

/* ---------- Résumé ---------- */
function Resume() {
  return (
    <section className="cv wrap" id="resume">
      <div className="sec-head">
        <Title>Résumé</Title>
        <div className="cv-btns">
          <a className="btn btn-dark magnetic" href={profile.cv} download>Download CV <span className="dot-ico"><Arrow dir="down" /></span></a>
          <a className="link-u" href={profile.cv} target="_blank" rel="noreferrer">View in browser</a>
        </div>
      </div>
      <div className="cv-grid">
        <div className="cv-col">
          <p className="mono eyebrow">Experience</p>
          {experience.map((e, i) => (
            <div className="cv-row" key={e.title}>
              <span className="mono cv-when">{i === 0 ? <><span className="pulse" /> Now</> : e.when}</span>
              <div><h3>{e.title}</h3><p className="cv-org">{e.org}{i === 0 ? ` · ${e.when}` : ''}</p><p>{e.text}</p></div>
            </div>
          ))}
          <p className="mono eyebrow mt">Education</p>
          <div className="cv-row">
            <span className="mono cv-when">{education.when}</span>
            <div><h3>{education.title}</h3><p className="cv-org">{education.org} · {education.note}</p></div>
          </div>
        </div>
        <div className="cv-col">
          <p className="mono eyebrow">Certifications</p>
          <ul className="certs">
            {certifications.map(c => <li className="cv-row-lite" key={c.name}><strong>{c.name}</strong><span className="mono">{c.org} · {c.when}</span></li>)}
          </ul>
          <p className="mono eyebrow mt">Tools I use daily</p>
          <div className="tags">{['VS Code', 'Claude Code', 'Git', 'GitHub', 'Postman', 'Playwright', 'AWS Lightsail', 'Vercel'].map(t => <span key={t}>{t}</span>)}</div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function Faq() {
  const toggle = e => {
    // smooth open/close height animation
    e.preventDefault();
    const d = e.currentTarget.parentElement;
    const body = d.querySelector('p');
    if (d.open) {
      gsap.to(body, { height: 0, opacity: 0, duration: .35, ease: 'power2.inOut', onComplete: () => { d.open = false; gsap.set(body, { clearProps: 'all' }); } });
    } else {
      d.open = true;
      gsap.from(body, { height: 0, opacity: 0, duration: .45, ease: 'power2.out', clearProps: 'all' });
    }
  };
  return (
    <section className="faq wrap">
      <div className="sec-head">
        <Title>Questions, answered</Title>
        <p className="sec-side">Something else? <a className="link-u" href={`mailto:${profile.email}`}>Write to me</a></p>
      </div>
      <div className="faq-list">
        {faqs.map(f => (
          <details key={f.q}>
            <summary onClick={toggle}><span>{f.q}</span><i aria-hidden="true" /></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ---------- Closing + footer ---------- */
function Closing() {
  const [hi, setHi] = useState(false);
  return (
    <section className={`closing wrap-wide ${hi ? 'is-hi' : ''}`} id="contact">
      <div className="cl-left">
        <div className="cl-pattern" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />
        <h2><span className="mask"><span className="mask-in">Your next build</span></span> <span className="mask"><span className="mask-in">starts with <b>one</b></span></span> <span className="mask"><span className="mask-in"><b>short email.</b></span></span></h2>
        <div className="cl-bottom">
          <a className="btn btn-accent magnetic" href={`mailto:${profile.email}`}
            onMouseEnter={() => setHi(true)} onMouseLeave={() => setHi(false)} onFocus={() => setHi(true)} onBlur={() => setHi(false)}>
            Write to me <span className="dot-ico"><Arrow /></span>
          </a>
          <div className="cl-meta mono">
            <span className="cl-avail"><span className="pulse" />{profile.status}</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        </div>
      </div>
      <div className="cl-right" aria-hidden="true">
        <div className="grain" />
        <span className="cl-bubble">Hey! Let's talk <i>👋</i></span>
        <img className="cl-pic cl-pic-a" src="/img/anbu-cutout.webp" alt="" loading="lazy" />
        <img className="cl-pic cl-pic-b" src="/img/anbu-peace.webp" alt="" loading="lazy" />
      </div>
    </section>
  );
}

function ThemeSwitch({ value, onChange }) {
  const opts = [['auto', 'Auto — changes every 3 seconds'], ['orange', 'Orange'], ['crimson', 'Red'], ['mono', 'Black & white']];
  return (
    <div className="theme-sw" role="group" aria-label="Colour theme">
      <span className="sw-label">Colour</span>
      {opts.map(([k, l]) => (
        <button key={k} className={`sw sw-${k} ${value === k ? 'on' : ''}`} onClick={() => onChange(k)} aria-pressed={value === k} title={l}><span className="sr">{l}</span></button>
      ))}
    </div>
  );
}

function Footer({ theme, setTheme, base = '' }) {
  return (
    <footer className="ft">
      <div className="wrap ft-in">
        <div className="ft-brand">
          <p className="mono eyebrow"><span className="pulse" />{profile.status}</p>
          <p className="ft-line">{profile.role}<br />{profile.location}</p>
          <a className="link-u" href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <div className="ft-cols">
          <div><p className="mono eyebrow">Site</p><a href={base ? '/' : '#top'}>Home</a><a href="/work">All work</a><a href={`${base}#skills`}>Skills</a><a href={`${base}#about`}>About</a><a href={`${base}#resume`}>Résumé</a></div>
          <div><p className="mono eyebrow">Elsewhere</p><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={`mailto:${profile.email}`}>Email</a></div>
        </div>
      </div>
      <div className="ft-name" aria-label={profile.first}>
        {profile.first.split('').map((c, i) => <span key={i} className="ft-char" aria-hidden="true">{c}</span>)}
      </div>
      <div className="wrap ft-bottom mono">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <ThemeSwitch value={theme} onChange={setTheme} />
        <a href="#top">Back to top <Arrow dir="up" /></a>
      </div>
    </footer>
  );
}

/* ---------- Motion ---------- */
function useMotion(root) {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const cleanups = [];
    let lenis;
    if (reduce) { document.querySelector('.loader')?.remove(); return; }

    lenis = new Lenis({ duration: 1.1 });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = t => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
    window.__lenis = lenis;

    // like the reference: the floating menu appears only once you scroll
    const hd = document.querySelector('.hd');
    const onHome = !!document.querySelector('.hero');
    const setTop = y => hd.classList.toggle('is-top', onHome && y < 160);
    setTop(window.scrollY);
    lenis.on('scroll', ({ scroll }) => setTop(scroll));

    // jump to a section when arriving with a #hash (e.g. from /work → /#skills)
    const landOn = target => {
      const pad = parseFloat(getComputedStyle(target).paddingTop) || 0;
      const headerSpace = window.innerWidth <= 760 ? 84 : 104;
      return target.id === 'top' ? 0 : Math.min(0, pad - headerSpace);
    };
    const goHash = () => {
      const t = location.hash && document.querySelector(location.hash);
      if (t) { lenis.scrollTo(t, { immediate: true, offset: landOn(t), force: true }); ScrollTrigger.refresh(); }
    };
    const home = !!document.querySelector('.hero');
    if (!home) { lenis.start(); }

    const ctx = gsap.context(() => {
      /* 1. loader → hero entrance (home page only) */
      if (home) {
      const counter = { v: 0 };
      const tl = gsap.timeline({ onComplete: () => { lenis.start(); goHash(); } });
      tl.from('.loader-name', { yPercent: 100, duration: .7, ease: 'expo.out' })
        .to(counter, { v: 100, duration: 1.1, ease: 'power2.inOut', onUpdate: () => { const n = document.querySelector('.lc-num'); if (n) n.textContent = Math.round(counter.v); } }, '<')
        .to('.loader', { yPercent: -100, duration: .9, ease: 'expo.inOut' }, '+=.1')
        .set('.loader', { display: 'none' })
        .from('.hero', { scale: .92, borderRadius: 60, duration: 1.1, ease: 'expo.out' }, '-=.55')
        .from('.hn-char', { yPercent: 110, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .07 }, '<.1')
        .from('.hero-portrait', { y: 160, opacity: 0, duration: 1.4, ease: 'expo.out' }, '<.15')
        .from('.tag-open, .tag-close', { opacity: 0, duration: .6 }, '<.4')
        .from('.hero-panel > *, .hero-foot > *, .hd-logo, .menu-btn', { y: 26, opacity: 0, duration: .9, ease: 'power3.out', stagger: .07, clearProps: 'transform,opacity' }, '<.1')
        .from('.scroll-hint', { opacity: 0, duration: .6 }, '<.5');

      // typewriter on the hero eyebrow
      const typed = document.querySelector('.typed');
      if (typed) {
        const full = typed.textContent; typed.textContent = '';
        const st = { n: 0 };
        tl.to(st, { n: full.length, duration: 1.2, ease: 'none', onUpdate: () => { typed.textContent = full.slice(0, Math.round(st.n)); } }, '<');
      }

      }

      /* 2. hero scroll parallax + mouse parallax */
      gsap.to('.hero-name', { yPercent: 22, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero-portrait', { yPercent: 8, scale: 1.04, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      if (fine && document.querySelector('.hero-stage')) {
        const stage = document.querySelector('.hero-stage');
        const px = gsap.quickTo('.hero-portrait', 'x', { duration: 1, ease: 'power3' });
        const nx = gsap.quickTo('.hero-name', 'x', { duration: 1.2, ease: 'power3' });
        const gx = gsap.quickTo('.hero-glow', 'x', { duration: 1.4, ease: 'power3' });
        const gy = gsap.quickTo('.hero-glow', 'y', { duration: 1.4, ease: 'power3' });
        const move = e => {
          const r = stage.getBoundingClientRect();
          const dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
          px(dx * 26); nx(dx * -40); gx(dx * r.width * .6); gy(dy * r.height * .6);
        };
        stage.addEventListener('mousemove', move);
        cleanups.push(() => stage.removeEventListener('mousemove', move));
      }

      /* 3. marquee driven by scroll velocity */
      const mq = gsap.to('.mq-track', { xPercent: -50, repeat: -1, ease: 'none', duration: 28 });
      ScrollTrigger.create({
        onUpdate: self => {
          const v = self.getVelocity() / 300;
          gsap.to(mq, { timeScale: (self.direction === 1 ? 1 : -1) * Math.max(1, Math.abs(v)), duration: .4, overwrite: true });
        },
      });

      /* 4. word-by-word fill on big statements */
      gsap.utils.toArray('.fill').forEach(el => {
        gsap.fromTo(el.querySelectorAll('.w'), { opacity: .14 }, {
          opacity: 1, stagger: .05, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 45%', scrub: true },
        });
      });

      /* 5. masked titles */
      gsap.utils.toArray('.mask-in').forEach(el => {
        gsap.from(el, { yPercent: 110, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
      });

      /* 6. generic staggers */
      const stagger = (sel, opts = {}) => gsap.utils.toArray(sel).forEach(group => {
        gsap.from(group.children, { y: 50, opacity: 0, duration: 1, ease: 'power3.out', stagger: .08, ...opts, scrollTrigger: { trigger: group, start: 'top 85%' } });
      });
      stagger('.chips', { y: 20, stagger: .04, duration: .6 });
      stagger('.three');
      stagger('.sk-grid', { y: 60 });
      stagger('.faq-list', { y: 30, stagger: .06 });
      stagger('.certs', { y: 20 });
      gsap.utils.toArray('.rv, .sec-side, .cv-btns').forEach(el => gsap.from(el, { y: 30, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
      gsap.utils.toArray('.cv-col').forEach(col => gsap.from(col.querySelectorAll('.cv-row, .eyebrow, .tags'), { x: -30, opacity: 0, duration: .8, ease: 'power3.out', stagger: .08, scrollTrigger: { trigger: col, start: 'top 80%' } }));

      /* 7. count-up stats */
      gsap.utils.toArray('[data-count]').forEach(el => {
        const raw = el.dataset.count; const num = parseFloat(raw); const suffix = raw.replace(/[\d.]/g, '');
        if (Number.isNaN(num)) return;
        const o = { v: 0 };
        gsap.to(o, { v: num, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => { el.textContent = Math.round(o.v) + suffix; } });
      });

      /* 8. Selected work: pin the section and slide the cards sideways (desktop);
            phones swipe the row natively */
      const track = document.querySelector('.hs-track');
      if (track) {
        const cards = track.children.length;
        const cur = document.querySelector('.hs-cur');
        const setCount = prog => { if (cur) cur.textContent = String(Math.min(cards, Math.floor(prog * cards) + 1)).padStart(2, '0'); };
        if (window.matchMedia('(min-width: 761px)').matches) {
          const dist = () => Math.max(0, track.scrollWidth - document.querySelector('.hs-viewport').clientWidth);
          gsap.to(track, {
            x: () => -dist(), ease: 'none',
            scrollTrigger: {
              trigger: '.hs', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .8, invalidateOnRefresh: true, anticipatePin: 1,
              onUpdate: self => { gsap.set('.hs-fill', { scaleX: self.progress }); setCount(self.progress); },
            },
          });
        } else {
          const vp = document.querySelector('.hs-viewport');
          const onS = () => { const prog = vp.scrollLeft / Math.max(1, vp.scrollWidth - vp.clientWidth); gsap.set('.hs-fill', { scaleX: prog }); setCount(prog); };
          vp.addEventListener('scroll', onS, { passive: true });
          cleanups.push(() => vp.removeEventListener('scroll', onS));
        }
        gsap.from('.hs-card', { opacity: 0, duration: 1, ease: 'power2.out', stagger: .08, scrollTrigger: { trigger: '.hs', start: 'top 80%' } });
      }
      gsap.from('.wp-card', { y: 50, opacity: 0, duration: .9, ease: 'power3.out', stagger: .06, delay: .1 });

      /* 9. process: line draws, cards flip in */
      gsap.from('.proc-line', { scaleX: 0, ease: 'none', scrollTrigger: { trigger: '.proc-list', start: 'top 80%', end: 'bottom 60%', scrub: true } });
      gsap.from('.proc-list li', { y: 90, rotateX: -35, opacity: 0, transformOrigin: 'top center', duration: 1.1, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.proc-list', start: 'top 80%' } });

      /* 10. about image clip reveal + inner zoom */
      gsap.fromTo('.about-img', { clipPath: 'inset(100% 0% 0% 0% round 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 32px)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: '.about-img', start: 'top 80%' } });
      gsap.fromTo('.about-img img', { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.about-img', start: 'top bottom', end: 'bottom top', scrub: true } });

      /* 11. closing + footer */
      gsap.from('.cl-left, .cl-right', { y: 80, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.closing', start: 'top 85%' } });
      gsap.from('.cl-pic', { yPercent: 25, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.closing', start: 'top 75%' } });
      gsap.fromTo('.ft-char', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.ft-name', start: 'top bottom' } });

      /* 12. custom cursor + magnetic buttons + tilt cards (mouse only) */
      if (fine) {
        const cur = document.querySelector('.cursor');
        const label = cur.querySelector('.cursor-label');
        const cx = gsap.quickTo(cur, 'x', { duration: .45, ease: 'power3' });
        const cy = gsap.quickTo(cur, 'y', { duration: .45, ease: 'power3' });
        const onMove = e => { cx(e.clientX); cy(e.clientY); };
        const onOver = e => {
          const t = e.target.closest('[data-cursor], a, button, summary');
          cur.classList.toggle('is-link', !!t && !t.dataset.cursor);
          cur.classList.toggle('is-label', !!t?.dataset.cursor);
          label.textContent = t?.dataset.cursor || '';
        };
        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseover', onOver);
        document.documentElement.classList.add('has-cursor');
        cleanups.push(() => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseover', onOver); document.documentElement.classList.remove('has-cursor'); });

        document.querySelectorAll('.magnetic').forEach(el => {
          const mx = gsap.quickTo(el, 'x', { duration: .5, ease: 'elastic.out(1, .4)' });
          const my = gsap.quickTo(el, 'y', { duration: .5, ease: 'elastic.out(1, .4)' });
          const m = e => { const r = el.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .3); my((e.clientY - r.top - r.height / 2) * .35); };
          const l = () => { mx(0); my(0); };
          el.addEventListener('mousemove', m); el.addEventListener('mouseleave', l);
          cleanups.push(() => { el.removeEventListener('mousemove', m); el.removeEventListener('mouseleave', l); });
        });

        // footer name: letters near the mouse turn thin, far ones stay heavy
        const ftName = document.querySelector('.ft-name');
        if (ftName) {
          const chars = [...ftName.querySelectorAll('.ft-char')];
          const fm = e => chars.forEach(c => {
            const r = c.getBoundingClientRect();
            const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
            const t = Math.max(0, 1 - d / (r.width * 1.4));
            c.style.fontWeight = Math.round(900 - 800 * t);
          });
          const fl = () => chars.forEach(c => { c.style.fontWeight = ''; });
          ftName.addEventListener('mousemove', fm); ftName.addEventListener('mouseleave', fl);
          cleanups.push(() => { ftName.removeEventListener('mousemove', fm); ftName.removeEventListener('mouseleave', fl); });
        }

        document.querySelectorAll('.tilt').forEach(el => {
          const m = e => {
            const r = el.getBoundingClientRect();
            gsap.to(el, { rotateY: ((e.clientX - r.left) / r.width - .5) * 10, rotateX: -((e.clientY - r.top) / r.height - .5) * 10, transformPerspective: 800, duration: .5, ease: 'power2.out' });
            el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
            el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
          };
          const l = () => gsap.to(el, { rotateX: 0, rotateY: 0, duration: .8, ease: 'elastic.out(1, .5)' });
          el.addEventListener('mousemove', m); el.addEventListener('mouseleave', l);
          cleanups.push(() => { el.removeEventListener('mousemove', m); el.removeEventListener('mouseleave', l); });
        });
      }

      /* 13. collage: screenshots stay hidden until the mouse is over the headline */
      const stage = document.querySelector('.meet-stage');
      if (stage && fine) {
        const cls = [...stage.querySelectorAll('.cl')];
        const on = () => stage.classList.add('is-on');
        const off = () => { stage.classList.remove('is-on'); cls.forEach(c => { c.style.translate = ''; }); };
        const mv = e => {
          const r = stage.getBoundingClientRect();
          const dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
          cls.forEach(c => { const k = parseFloat(c.dataset.speed) * -90; c.style.translate = `${dx * k}px ${dy * k}px`; });
        };
        stage.addEventListener('mouseenter', on); stage.addEventListener('mouseleave', off); stage.addEventListener('mousemove', mv);
        cleanups.push(() => { stage.removeEventListener('mouseenter', on); stage.removeEventListener('mouseleave', off); stage.removeEventListener('mousemove', mv); });
      }

      /* 15. page turns dark while the process section is on screen */
      ScrollTrigger.create({ trigger: '.proc', start: 'top 55%', end: 'bottom 45%', toggleClass: { targets: 'body', className: 'is-dark' } });

      /* 16. nav links: colour wipe, jump, wipe away */
      document.querySelectorAll('.dock a[href^="#"], .panel-nav a, .ft-cols a[href^="#"], .ft-bottom a[href^="#"], .hd-logo').forEach(a => {
        const go = e => {
          const href = a.getAttribute('href') || '';
          if (!href.startsWith('#')) return; // links to another page navigate normally
          const target = document.querySelector(href);
          if (!target) return;
          e.preventDefault(); // React's onClick still runs, so the phone menu closes
          // land so the section's heading sits just under the floating header
          const offset = landOn(target);
          gsap.timeline()
            .set('.wipe', { display: 'block', yPercent: 100 })
            .to('.wipe', { yPercent: 0, duration: .5, ease: 'expo.in' })
            .add(() => { lenis.scrollTo(target, { immediate: true, offset, force: true }); ScrollTrigger.update(); })
            .to('.wipe', { yPercent: -100, duration: .6, ease: 'expo.out', delay: .05 })
            .set('.wipe', { display: 'none' });
        };
        a.addEventListener('click', go);
        cleanups.push(() => a.removeEventListener('click', go));
      });

      /* 17. buttons fill with colour from where the mouse enters */
      document.querySelectorAll('.btn').forEach(btn => {
        const enter = e => { const r = btn.getBoundingClientRect(); btn.style.setProperty('--fx', `${e.clientX - r.left}px`); btn.style.setProperty('--fy', `${e.clientY - r.top}px`); };
        btn.addEventListener('mouseenter', enter); btn.addEventListener('mouseleave', enter);
        cleanups.push(() => { btn.removeEventListener('mouseenter', enter); btn.removeEventListener('mouseleave', enter); });
      });

      /* scroll progress bar */
      gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });
    }, root);

    return () => { ctx.revert(); cleanups.forEach(f => f()); gsap.ticker.remove(raf); lenis?.destroy(); window.__lenis = null; };
  }, [root]);
}

const PALETTES = ['orange', 'mono', 'crimson'];
const THEME_COLOR = { orange: '#e98a33', crimson: '#c8143c', mono: '#111111' };

/* mode: 'auto' cycles orange → black & white → red every 3 s; otherwise fixed */
function useTheme() {
  const [mode, setMode] = useState(() => {
    try { return localStorage.getItem('anbu-theme') || defaultTheme; } catch { return defaultTheme; }
  });
  useEffect(() => {
    const root = document.documentElement;
    const apply = pal => {
      root.dataset.theme = pal;
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[pal]);
    };
    try { localStorage.setItem('anbu-theme', mode); } catch { /* storage unavailable */ }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (mode !== 'auto') { apply(mode); return; }
    let i = 0; apply(PALETTES[0]);
    if (reduce) return;
    const id = setInterval(() => { if (!document.hidden) { i = (i + 1) % PALETTES.length; apply(PALETTES[i]); } }, 3000);
    return () => clearInterval(id);
  }, [mode]);
  return [mode, setMode];
}

const IS_WORK = typeof location !== 'undefined' && location.pathname.replace(/\/+$/, '') === '/work';

export default function App() {
  const root = useRef(null);
  useEffect(() => { if (IS_WORK) document.title = 'All work — Anbu Nagarathinam'; }, []);
  const [theme, setTheme] = useTheme();
  const [lb, setLb] = useState(null);
  const closeLb = useCallback(() => setLb(null), []);
  const [proj, setProj] = useState(null);
  const closeProj = useCallback(() => setProj(null), []);
  const stepProj = useCallback(d => setProj(i => (i + d + projects.length) % projects.length), []);
  useMotion(root);
  return (
    <div ref={root}>
      <a href="#main" className="skip">Skip to content</a>
      <div className="progress" aria-hidden="true" />
      <div className="wipe" aria-hidden="true"><span>{profile.first.toUpperCase()}</span></div>
      {!IS_WORK && <Loader />}
      <Cursor />
      <Header base={IS_WORK ? '/' : ''} />
      <main id="main">
        {IS_WORK ? (
          <>
            <WorkPage onProject={setProj} />
            <Closing />
          </>
        ) : (
          <>
            <Hero />
            <Marquee />
            <Meet />
            <Intro />
            <WorkScroll onProject={setProj} />
            <Skills />
            <Process />
            <About />
            <Resume />
            <Faq />
            <Closing />
          </>
        )}
      </main>
      <Footer theme={theme} setTheme={setTheme} base={IS_WORK ? '/' : ''} />
      <ProjectPanel index={proj} onClose={closeProj} onOpen={setLb} onStep={stepProj} />
      <Lightbox data={lb} onClose={closeLb} />
    </div>
  );
}
