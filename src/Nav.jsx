import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { profile } from './portfolioData';

// Reads the theme the anti-flash script in index.html already applied to
// <html data-theme="...">, so the toggle's initial render matches what the
// user is actually seeing (no mismatch flash on mount).
function getInitialTheme() {
  if (typeof document === 'undefined') return 'light';
  const attr = document.documentElement.getAttribute('data-theme');
  return attr === 'dark' ? 'dark' : 'light';
}

// Section anchors only exist on the home page ("/"). From another route,
// these links first navigate home, then Home.jsx scrolls to the hash on mount.
const links = [
  { href: '/#skills', label: 'Skills' },
  { href: '/#projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: profile.resume, label: 'Resume', external: true },
];

// Section ids (in order) that the scroll-spy watches while on the home page.
const SPY_IDS = ['skills', 'projects'];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('');
  const [theme, setTheme] = useState(getInitialTheme);
  const location = useLocation();

  useEffect(() => {
    AOS.init({ duration: 700, easing: 'ease-out', once: true });
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      // Private browsing / storage disabled — theme still applies for this
      // page view, it just won't be remembered next visit.
    }
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  useEffect(() => {
    setOpen(false);
  }, [location]);

  // Scroll-spy: highlight whichever home-page section is currently in view.
  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveHash('');
      return;
    }

    const sections = SPY_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveHash(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  const isActive = (link) => {
    if (link.external) return false;
    if (link.href.startsWith('/#')) {
      return location.pathname === '/' && activeHash === link.href.slice(1);
    }
    return location.pathname === link.href;
  };

  return (
    <nav
      className="sticky top-0 z-50 bg-navbar backdrop-blur-md border-b border-muted/50"
      data-aos="fade-down"
      data-aos-duration="500"
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="h-16 flex items-center justify-between">
          <Link
            to="/"
            className="font-mono text-base tracking-widest text-amber-400 hover:text-amber-300 transition-colors"
          >
            ANBU<span className="text-paper/40">.N</span>
          </Link>

          <div className="flex items-center gap-3 md:gap-8">
            <div className="hidden md:flex items-center gap-8">
              {links.map((link) =>
                link.external ? (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-paper/60 hover:text-amber-300 transition-colors"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={`relative py-1 text-sm font-medium transition-colors group ${
                      isActive(link) ? 'text-amber-300' : 'text-paper/60 hover:text-amber-300'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-amber-400 transition-all duration-300 ${
                        isActive(link) ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                )
              )}
            </div>

            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex items-center justify-center w-9 h-9 rounded-full border border-paper/15 text-paper/70 hover:border-amber-400/40 hover:text-amber-300 transition-colors"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              className="md:hidden text-paper/80"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden pb-5 flex flex-col gap-1">
            {links.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-3 rounded-lg text-sm font-medium text-paper/70 hover:bg-ink/5 hover:text-amber-300 transition-colors"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link) ? 'bg-ink/5 text-amber-300' : 'text-paper/70 hover:bg-ink/5 hover:text-amber-300'
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
