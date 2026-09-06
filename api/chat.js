// Vercel serverless function.
//
// Anything placed in an /api folder at the project root is automatically
// deployed by Vercel as its own backend endpoint alongside the static Vite
// build — no separate server or hosting needed. This file becomes reachable
// at:  https://<your-site>.vercel.app/api/chat
//
// This is the ONLY place that ever sees the AI provider's API key. The key
// lives in Vercel's dashboard (Project Settings -> Environment Variables)
// and is injected into `process.env` at request time on Vercel's servers —
// it is never sent to, or readable by, the browser.

import {
  profile,
  projects,
  skillGroups,
  internships,
  education,
  certifications,
} from '../src/portfolioData.js';

// Everything the assistant is allowed to know about Anbu, flattened into one
// plain-text block and rebuilt fresh on every request from portfolioData.js —
// so it can never drift out of sync with the rest of the site. Update the
// resume data there and the chat widget's answers update automatically.
function buildSystemPrompt() {
  const skillsText = skillGroups.map((g) => `${g.label}: ${g.items.join(', ')}`).join('\n');

  const projectsText = projects
    .map((p) => `- ${p.title} (${p.category}, ${p.year}): ${p.summary} Tech: ${p.tech.join(', ')}.`)
    .join('\n');

  const internshipsText = internships
    .map((i) => `- ${i.role} at ${i.org} (${i.period}): ${i.summary}`)
    .join('\n');

  const certsText = certifications.map((c) => `- ${c.name} — ${c.org} (${c.date})`).join('\n');

  return `
You are Ani, the portfolio assistant for ${profile.name}, a ${profile.role} based in ${profile.location}.
Answer visitor questions about Anbu using ONLY the facts below. Keep replies short (2-4 sentences),
friendly, and specific — this is a chat bubble on his portfolio site, not an essay. If something is
asked that isn't covered here, say you don't have that detail and suggest the visitor use the contact
form. Never invent projects, dates, or skills that aren't listed below.

PROJECTS:
${projectsText}

SKILLS:
${skillsText}

EXPERIENCE:
${internshipsText}

EDUCATION:
${education.degree}, ${education.school} (${education.period}). ${education.detail}

CERTIFICATIONS:
${certsText}

Contact email: ${profile.email}
`.trim();
}

// --- Provider adapters -------------------------------------------------
// Each adapter sends the same system prompt + trimmed message history and
// returns the reply text. Swapping AI_PROVIDER in Vercel's dashboard moves
// between them — no code change needed.

async function callAnthropic(systemPrompt, messages) {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || 'claude-haiku-4-5',
      max_tokens: 300,
      system: systemPrompt,
      messages,
    }),
  });

  if (!response.ok) {
    throw new Error(`Anthropic API error ${response.status}: ${await response.text()}`);
  }

  const data = await response.json();
  return data.content?.[0]?.text ?? "Sorry, I couldn't come up with a reply.";
}

async function callOpenAI(systemPrompt, messages) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      max_tokens: 300,
      messages: [{ role: 'system', content: systemPrompt }, ...messages],
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error ${response.status}: ${await response.text()}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content ?? "Sorry, I couldn't come up with a reply.";
}

const PROVIDERS = { anthropic: callAnthropic, openai: callOpenAI };

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { messages } = req.body || {};
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'messages array is required' });
    }

    // Cap what gets sent per request — keeps token usage predictable even
    // if a visitor has a long back-and-forth.
    const trimmed = messages.slice(-10).map((m) => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: String(m.content ?? '').slice(0, 2000),
    }));

    const provider = (process.env.AI_PROVIDER || 'anthropic').toLowerCase();
    const callProvider = PROVIDERS[provider];
    if (!callProvider) {
      return res.status(500).json({ error: `Unknown AI_PROVIDER "${provider}"` });
    }

    const reply = await callProvider(buildSystemPrompt(), trimmed);
    return res.status(200).json({ reply });
  } catch (err) {
    console.error('chat function error:', err);
    return res.status(500).json({ error: 'Something went wrong talking to the AI provider.' });
  }
}
