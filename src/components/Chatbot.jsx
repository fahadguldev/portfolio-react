import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import SuggestionChips from './SuggestionChips';
import chatbotSuggestions from './chatbotSuggestions';
import { FiSend, FiX } from './icons';

const API_URL = 'https://chatbot-backend-virid-ten.vercel.app/api/pattern-match';

const markdown = {
  a: (props) => <a {...props} target="_blank" rel="noopener noreferrer" className="font-medium text-emerald-700 underline dark:text-emerald-400" />,
  p: (props) => <p {...props} className="leading-relaxed [&:not(:first-child)]:mt-2" />,
};

function Bubble({ message }) {
  const mine = message.sender === 'user';
  return (
    <div className={`mb-3 flex ${mine ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[82%] break-words rounded-2xl px-4 py-2.5 text-sm ${
          mine
            ? 'rounded-br-md bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
            : 'rounded-bl-md border border-zinc-200 bg-white text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200'
        }`}
      >
        {mine ? message.text : <ReactMarkdown components={markdown}>{message.text}</ReactMarkdown>}
      </div>
    </div>
  );
}

export default function Chatbot({ onClose }) {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, typing]);

  const send = async (preset) => {
    const text = (typeof preset === 'string' ? preset : query).trim();
    if (!text || typing) return;
    setMessages((m) => [...m, { id: Date.now(), sender: 'user', text }]);
    setQuery('');
    setTyping(true);
    let answer;
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: text }),
      });
      const data = await res.json();
      answer = data.answer || 'Sorry, I couldn’t process that. Please try rephrasing.';
    } catch {
      answer = 'I’m having trouble connecting right now. You can always email devfahad785@gmail.com.';
    }
    setMessages((m) => [...m, { id: Date.now() + 1, sender: 'bot', text: answer }]);
    setTyping(false);
  };

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm sm:hidden" onClick={onClose} aria-hidden />
      <div
        role="dialog"
        aria-label="Chat assistant"
        className="animate-chat-in fixed inset-x-0 bottom-0 z-50 flex h-[85dvh] flex-col overflow-hidden rounded-t-3xl border border-zinc-200 bg-zinc-50 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 sm:relative sm:h-[580px] sm:w-[380px] sm:rounded-3xl"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-3">
            <img src="/images/fahad.webp" alt="" className="h-9 w-9 rounded-full object-cover object-top" />
            <div>
              <p className="text-sm font-semibold">Fahad’s assistant</p>
              <p className="flex items-center gap-1.5 text-[11px] text-zinc-500">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Replies instantly
              </p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800" aria-label="Close chat">
            <FiX className="h-5 w-5" />
          </button>
        </div>

        <div className="scrollbar-hide flex-1 overflow-y-auto px-4 py-4" aria-live="polite">
          {messages.length === 0 && (
            <div className="py-8 text-center">
              <p className="font-semibold">Hi there 👋</p>
              <p className="mx-auto mt-1 max-w-[260px] text-sm text-zinc-500 dark:text-zinc-400">
                Ask me about Fahad’s skills, projects or experience.
              </p>
            </div>
          )}
          {messages.map((m) => (
            <Bubble key={m.id} message={m} />
          ))}
          {typing && (
            <div className="mb-3 flex gap-1 rounded-2xl rounded-bl-md border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900 w-fit" aria-label="Typing">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400" style={{ animationDelay: `${i * 0.12}s` }} />
              ))}
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {showSuggestions && (
          <SuggestionChips
            suggestions={chatbotSuggestions}
            onSelect={send}
            disabled={typing}
            resetTrigger={messages.length}
            onClose={() => setShowSuggestions(false)}
          />
        )}

        <form
          className="flex items-center gap-2 border-t border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <label htmlFor="chat-input" className="sr-only">Message</label>
          <input
            id="chat-input"
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a message…"
            autoComplete="off"
            className="flex-1 rounded-full bg-zinc-100 px-4 py-2.5 text-sm outline-none placeholder:text-zinc-400 focus:ring-2 focus:ring-emerald-500 dark:bg-zinc-800"
          />
          <button
            type="submit"
            disabled={!query.trim() || typing}
            className="rounded-full bg-zinc-900 p-2.5 text-white disabled:opacity-40 dark:bg-white dark:text-zinc-900"
            aria-label="Send"
          >
            <FiSend className="h-4 w-4" />
          </button>
        </form>
      </div>
    </>
  );
}
