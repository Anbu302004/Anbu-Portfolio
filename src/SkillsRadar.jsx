import {
  Code2, Globe, Server, Database, Wrench, Layers, Sparkles,
  Webhook, Boxes, GitBranch, Zap, Plug, Brain,
} from 'lucide-react';
import { FaJava } from 'react-icons/fa6';
import {
  SiJavascript, SiReact, SiAngular, SiHtml5, SiCss, SiBootstrap,
  SiNodedotjs, SiSpringboot, SiDotnet, SiMysql, SiGit, SiGithub,
  SiPostman, SiAnthropic,
} from 'react-icons/si';
import { skillGroups } from './portfolioData';

// Category header icon, by skillGroups[].key
const GROUP_ICON = {
  lang: Code2,
  web: Globe,
  backend: Server,
  data: Database,
  tools: Wrench,
  concepts: Layers,
  ai: Sparkles,
};

// One icon per tool for the "Tools & Technologies" grid. Real brand marks where
// one exists; a neutral concept icon where the item is an API/pattern rather
// than a product with a logo (REST APIs, OOP, DSA, MVC, OpenAI API, Groq AI, MCP,
// LLM Integration).
const TOOL_ICON = {
  Java: FaJava,
  JavaScript: SiJavascript,
  React: SiReact,
  Angular: SiAngular,
  HTML: SiHtml5,
  CSS: SiCss,
  Bootstrap: SiBootstrap,
  'Node.js': SiNodedotjs,
  'Spring Boot': SiSpringboot,
  '.NET': SiDotnet,
  'REST APIs': Webhook,
  MySQL: SiMysql,
  'SQL Server': Database,
  Git: SiGit,
  GitHub: SiGithub,
  Postman: SiPostman,
  OOP: Boxes,
  DSA: GitBranch,
  MVC: Layers,
  'Claude API': SiAnthropic,
  'OpenAI API': Sparkles,
  'Groq AI': Zap,
  MCP: Plug,
  'LLM Integration': Brain,
};

const allTools = skillGroups.flatMap((g) => g.items);

export default function SkillsSection() {
  return (
    <section className="w-full py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3 auto-rows-fr items-stretch">
          {skillGroups.map((group, index) => {
            const GroupIcon = GROUP_ICON[group.key] ?? Code2;
            return (
              <div
                key={group.key}
                className="skill-card group relative h-full min-h-[96px] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <div className="skill-card-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="absolute -top-14 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full bg-amber-400/10 blur-3xl" />
                </div>

                <div className="skill-card-shine pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0" />

                <div className="relative flex h-full flex-col">
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-amber-400/10 text-amber-400 shrink-0">
                      <GroupIcon size={15} />
                    </span>
                    <h3 className="text-[11px] uppercase tracking-[0.2em] font-mono text-paper/60 transition-colors duration-300 group-hover:text-amber-300">
                      {group.label}
                    </h3>
                    <span className="ml-auto text-[10px] font-mono text-paper/30">
                      {group.items.length} tools
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {group.items.map((item, itemIndex) => (
                      <span
                        key={item}
                        className="skill-pill px-2 py-0.5 rounded-full text-[12px] font-medium bg-white/[0.05] border border-white/10 text-paper/80"
                        style={{ animationDelay: `${index * 60 + itemIndex * 28}ms` }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ---------- Tools & Technologies ---------- */}
        <div className="mt-14">
          <h3 className="font-display text-lg font-semibold text-paper mb-6" data-aos="fade-up">
            Tools &amp; technologies
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {allTools.map((tool, i) => {
              const ToolIcon = TOOL_ICON[tool] ?? Code2;
              return (
                <div
                  key={tool}
                  className="tool-tile flex flex-col items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] py-5 px-2 text-center hover:border-amber-400/30 hover:-translate-y-0.5 transition-all duration-200"
                  data-aos="fade-up"
                  data-aos-delay={i * 25}
                >
                  <ToolIcon size={22} className="text-paper/70" />
                  <span className="text-[11px] text-paper/60 leading-tight">{tool}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .skill-card {
          transform: translateY(10px);
          opacity: 0;
          box-shadow: 0 0 0 rgba(0, 0, 0, 0);
          animation: cardIn 0.6s ease forwards;
          transition:
            transform 0.2s ease,
            border-color 0.2s ease,
            background 0.2s ease,
            box-shadow 0.2s ease;
        }

        .skill-card:hover {
          transform: translateY(-3px) scale(1.002);
          border-color: rgba(169, 116, 61, 0.32);
          background: rgba(169, 116, 61, 0.06);
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.2);
        }

        .skill-card:hover .skill-card-shine {
          opacity: 1;
          animation: shineSweep 0.9s ease forwards;
        }

        .skill-pill {
          transform: translateY(6px);
          opacity: 0;
          animation: pillIn 0.45s ease forwards;
          transition:
            transform 0.18s ease,
            border-color 0.18s ease,
            color 0.18s ease,
            background 0.18s ease;
        }

        .skill-pill:hover {
          transform: translateY(-1px) scale(1.03);
          border-color: rgba(169, 116, 61, 0.45);
          color: rgb(124 83 39);
          background: rgba(169, 116, 61, 0.10);
        }

        .tool-tile {
          opacity: 0;
          animation: cardIn 0.5s ease forwards;
        }

        @keyframes cardIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pillIn {
          from {
            opacity: 0;
            transform: translateY(6px) scale(0.985);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes shineSweep {
          0% {
            transform: translateX(-120%);
          }
          100% {
            transform: translateX(120%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .skill-card,
          .skill-pill,
          .skill-card-shine,
          .tool-tile {
            animation: none !important;
            transition: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
