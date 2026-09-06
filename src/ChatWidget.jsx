import { useEffect, useRef, useState } from 'react';
import { MessageCircle, X, Send, Loader2 } from 'lucide-react';

const GREETING = {
  role: 'assistant',
  content: "Hi! I'm Anbu's portfolio assistant — ask me about his projects, skills, or experience.",
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const next = [...messages, { role: 'user', content: text }];
    setMessages(next);
    setInput('');
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        // Skip the canned greeting — it isn't part of the real conversation.
        body: JSON.stringify({ messages: next.filter((m) => m !== GREETING) }),
      });

      if (!res.ok) throw new Error('Request failed');
      const data = await res.json();
      setMessages((m) => [...m, { role: 'assistant', content: data.reply }]);
    } catch (e) {
      setError("Couldn't reach the assistant right now — try again in a moment, or use the contact form.");
    } finally {
      setLoading(false);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close chat' : 'Open chat with Anbu\'s portfolio assistant'}
        className="fixed bottom-6 right-6 z-[900] w-14 h-14 rounded-full bg-amber-400 text-ink shadow-xl shadow-black/25 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-[900] w-[90vw] max-w-sm h-[70vh] max-h-[520px] bg-panel border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          <div className="px-4 py-3 border-b border-ink/10 bg-paper shrink-0">
            <p className="font-display font-semibold text-ink text-sm">Ask about Anbu</p>
            <p className="font-mono text-[10px] text-ink/50 mt-0.5">AI-powered · answers from his real projects</p>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                  m.role === 'user'
                    ? 'self-end bg-amber-400 text-ink rounded-br-sm'
                    : 'self-start bg-white/[0.05] border border-white/10 text-paper/85 rounded-bl-sm'
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="self-start flex items-center gap-2 text-paper/40 text-xs font-mono px-1">
                <Loader2 size={13} className="animate-spin" /> thinking…
              </div>
            )}
            {error && <p className="text-xs text-red-400 px-1">{error}</p>}
          </div>

          <div className="p-3 border-t border-white/10 flex items-center gap-2 shrink-0">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Ask a question…"
              className="flex-1 px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-sm text-paper placeholder:text-paper/30 outline-none focus:border-amber-400/50 transition-colors"
            />
            <button
              onClick={send}
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="w-9 h-9 shrink-0 rounded-lg bg-amber-400 text-ink flex items-center justify-center disabled:opacity-40 hover:bg-amber-300 transition-colors"
            >
              <Send size={15} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
