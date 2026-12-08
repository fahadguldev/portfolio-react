import { lazy, Suspense, useState } from 'react';
import { FiMessageCircle } from './icons';

// The chatbot (and react-markdown) is only downloaded when someone actually opens it.
const loadChatbot = () => import('./Chatbot');
const Chatbot = lazy(loadChatbot);

export default function ChatLauncher() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-[60] sm:bottom-6 sm:right-6">
      {open ? (
        <Suspense fallback={null}>
          <Chatbot onClose={() => setOpen(false)} />
        </Suspense>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          onMouseEnter={loadChatbot}
          onFocus={loadChatbot}
          className="group flex items-center gap-2 rounded-full bg-zinc-900 py-3 pl-4 pr-5 text-sm font-medium text-white shadow-lg shadow-zinc-900/20 transition-transform hover:scale-[1.03] active:scale-95 dark:bg-white dark:text-zinc-900"
          aria-label="Open chat assistant"
        >
          <FiMessageCircle className="h-5 w-5" aria-hidden />
          <span className="hidden sm:inline">Ask my assistant</span>
        </button>
      )}
    </div>
  );
}
